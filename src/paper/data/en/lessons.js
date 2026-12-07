// English text for lessons.js (same structure, keys, links and block order; only human-readable text translated).

export const LESSONS_EN = [
  // ───────────────────────────── DATA STRUCTURE ─────────────────────────────
  {
    key: 'complexity',
    side: 'ds',
    title: 'Complexity & Big-O',
    intro: 'Measures how fast running time grows as n gets large, ignoring constants · Part I asks for Θ of 5 code snippets, and almost every MCQ topic asks about running time',
    links: [['Complexity visualizer', '#/learn/algo/complexity']],
    blocks: [
      ['h', 'Growth orders you must memorize'],
      ['flow', ['Θ(1)', 'Θ(log n)', 'Θ(√n)', 'Θ(n)', 'Θ(n log n)', 'Θ(n²)']],
      ['p', 'After that comes <b>Θ(n²) < Θ(n³) < Θ(2ⁿ) < Θ(n!) < Θ(nⁿ)</b> · logs of every base grow equally (`log₂ n = Θ(log₁₀ n)`), but exponentials with different bases are different classes (`2ⁿ` is not `Θ(3ⁿ)`)'],
      ['table', {
        head: ['Symbol', 'Meaning', 'Compare to', 'True example'],
        rows: [
          ['O(g)', 'grows no faster than g (upper bound)', '≤', 'n² ∈ O(n³)'],
          ['Ω(g)', 'grows no slower than g (lower bound)', '≥', 'n² ∈ Ω(n log n)'],
          ['Θ(g)', 'grows at the same rate as g (both O and Ω)', '=', '3n² + 5n ∈ Θ(n²)'],
          ['o(g)', 'grows strictly slower than g', '<', 'n ∈ o(n log n)'],
          ['ω(g)', 'grows strictly faster than g', '>', '2ⁿ ∈ ω(n¹⁰⁰)'],
        ],
      }],
      ['h', 'Common loop patterns on the exam'],
      ['table', {
        head: ['code', 'Iterations', 'Θ'],
        rows: [
          ['`for(i=0;i<n;i++)`', 'n', 'Θ(n)'],
          ['`for(i=1;i<n;i*=2)`', 'log₂ n', 'Θ(log n)'],
          ['`for(i=1;i*i<=n;i++)`', '√n', 'Θ(√n)'],
          ['`for(i=0;i<n;i++) for(j=0;j<i;j++)`', '0 + 1 + … + (n−1) = n(n−1)/2', 'Θ(n²)'],
          ['`for(i=0;i<n;i++) for(j=1;j<n;j*=2)`', 'n · log₂ n', 'Θ(n log n)'],
          ['`for(i=n;i>0;i/=2) for(j=0;j<i;j++)`', 'n + n/2 + n/4 + … < 2n', 'Θ(n)'],
          ['`for(i=1;i<=n;i++) for(j=1;j<=n;j+=i)`', 'n/1 + n/2 + … + n/n ≈ n ln n', 'Θ(n log n)'],
        ],
      }],
      ['steps', {
        t: 'Finding Θ of code (Part I)',
        i: [
          ['Find the most frequently executed line', 'Usually the line inside the innermost loop'],
          ['Write the iteration count as a Σ', 'Check whether the inner loop bound depends on the outer loop variable'],
          ['Close the sum', 'Use the formulas in the next table'],
          ['Drop constants and lower-order terms', '`3n² + 100n + 7` → Θ(n²)'],
          ['Check break / return / if', 'If the iteration count depends on the data, separate best case from worst case'],
        ],
      }],
      ['table', {
        head: ['Sum', 'Value', 'Θ'],
        rows: [
          ['1 + 2 + … + n', 'n(n+1)/2', 'Θ(n²)'],
          ['1² + 2² + … + n²', 'n(n+1)(2n+1)/6', 'Θ(n³)'],
          ['1 + 2 + 4 + … + 2ᵏ', '2ᵏ⁺¹ − 1', 'Θ(2ᵏ)'],
          ['n + n/2 + n/4 + … + 1', '< 2n', 'Θ(n)'],
          ['1 + 1/2 + 1/3 + … + 1/n', '≈ ln n', 'Θ(log n)'],
          ['log 1 + log 2 + … + log n', 'log(n!)', 'Θ(n log n)'],
        ],
      }],
      ['cards', [
        ['Nested loops are not always n²', 'If the inner loop runs i times and i halves every iteration, the sum is a geometric series: Θ(n), not Θ(n log n)', 'red'],
        ['Functions called inside a loop have a cost too', '`v.erase(v.begin())`, `v.insert(v.begin(),x)`, `std::find` = Θ(n) per call · `s.find(x)` on a set = Θ(log n) · `v.size()` = Θ(1)', 'amber'],
        ['Passing a vector by value', '`void f(vector<int> v)` copies the whole thing, Θ(n) per call; called inside an n-iteration loop it becomes Θ(n²)', 'amber'],
        ['Example: i halves but j runs to n', '`for(i=n;i>1;i/=2) for(j=0;j<n;j++) s++;` the outer loop runs log n times and the inner loop runs a full n every time → Θ(n log n)', 'purple'],
        ['2ⁿ and 4ⁿ are different classes', '`2^(2n) = 4ⁿ` is not Θ(2ⁿ) · but `log(n²) = 2 log n` is still Θ(log n)', 'teal'],
      ]],
      ['note', 'When asked for Θ you must give a bound that is tight both above and below. Answering Θ(n²) for code that is really Θ(n) is wrong, even though O(n²) is true'],
    ],
    tips: [
      'Order: 1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n! < nⁿ',
      'Loop variable multiplied or divided by 2 = log n iterations · an inner loop whose bound halves with the outer loop sums to Θ(n)',
      '"n² ∈ O(n³)" is true but "n² ∈ Θ(n³)" is not: O is an upper bound, Ω a lower bound, Θ must be both',
      'Count the cost of STL calls inside loops too (erase/insert at the front of a vector and std::find are Θ(n))',
      'MCQ scoring is +1 / −0.5 for wrong: down to 2 choices you should guess (expected +0.25) · with 4 choices left you should skip (expected −0.125)',
    ],
  },

  {
    key: 'vector',
    side: 'ds',
    title: 'Vector (cp::vector)',
    intro: 'A vector is a dynamic array: any element is accessed in Θ(1), but inserting or erasing in the middle means shifting data · the exam likes to ask about mSize vs mCap, doubling on expand, and iterators that become invalid after expand',
    links: [['Vector', '#/learn/data/vector'], ['Pair', '#/learn/data/pair']],
    blocks: [
      ['h', 'What is inside'],
      ['cards', [
        ['mData', 'pointer to the array allocated with `new`, mCap slots in size', 'blue'],
        ['mSize', 'number of elements actually in use = `size()`', 'blue'],
        ['mCap', 'number of slots reserved = `capacity()` · always mSize ≤ mCap · the default constructor sets mCap = 1', 'blue'],
      ]],
      ['code', `void expand(size_t capacity) {
  T *arr = new T[capacity]();
  for (size_t i = 0; i < mSize; i++) arr[i] = mData[i];
  delete [] mData;
  mData = arr;
  mCap = capacity;
}
void ensureCapacity(size_t capacity) {
  if (capacity > mCap) {
    size_t s = (capacity > 2 * mCap) ? capacity : 2 * mCap;
    expand(s);
  }
}
iterator insert(iterator it, const T& element) {
  size_t pos = it - begin();        // save the position first, because expand invalidates it
  ensureCapacity(mSize + 1);
  for (size_t i = mSize; i > pos; i--) mData[i] = mData[i-1];
  mData[pos] = element;
  mSize++;
  return begin() + pos;
}`],
      ['table', {
        head: ['operation', 'Time', 'Notes'],
        rows: [
          ['`v[i]`, `at(i)`', 'Θ(1)', '`at` checks bounds, `[]` does not'],
          ['`push_back`', 'Θ(1) amortized', 'the call that triggers expand takes Θ(n)'],
          ['`pop_back`', 'Θ(1)', 'just `mSize--`'],
          ['`insert(it, x)` / `erase(it)`', 'Θ(n − pos)', 'Θ(n) at the front, Θ(1) at the back'],
          ['`size`, `empty`, `capacity`', 'Θ(1)', 'return a member variable directly'],
          ['Search for value x (`std::find`)', 'Θ(n)', 'if sorted, binary search is Θ(log n)'],
        ],
      }],
      ['h', 'Why push_back is amortized Θ(1)'],
      ['flow', ['cap 1', 'cap 2', 'cap 4', 'cap 8', 'cap 16', '× 2 and so on']],
      ['p', 'Over n push_backs, the total copying done by expands = 1 + 2 + 4 + … < 2n → <b>Θ(1) per call on average</b>, but the particular push_back that triggers an expand takes Θ(n) itself'],
      ['cards', [
        ['Iterators break after expand', 'expand creates a new array and deletes the old one; any iterator, pointer or reference you hold now points to freed memory. This is why insert saves `pos` before calling ensureCapacity', 'red'],
        ['Shallow copy (rule of three)', 'Without your own copy constructor / operator=, two variables share the same mData: changing one changes the other, and it is deleted twice on destruction', 'red'],
        ['pop_back does not free memory', 'It only decreases mSize; mCap stays the same', 'amber'],
        ['ensureCapacity(c)', 'If c > mCap it grows to max(c, 2·mCap), not just +1', 'teal'],
        ['Example', '`CP::vector<int> v;` (mCap = 1) then push_back 5 times → mCap goes 1 → 2 → 4 → 8 · ends with mSize = 5, mCap = 8 · while `CP::vector<int> w(5);` gives mSize = mCap = 5', 'purple'],
      ]],
      ['note', 'insert / erase / a push_back that triggers expand invalidates existing iterators — use the iterator the function returns, or keep an index instead'],
    ],
    tips: [
      'push_back is Θ(1) amortized, not every time: the call that expands takes Θ(n)',
      'ensureCapacity grows to max(requested size, 2·mCap)',
      'insert/erase cost is proportional to the number of elements after that position: front Θ(n), back Θ(1)',
      'pop_back only decreases mSize · no memory is freed',
      'A class that allocates with new needs a destructor, copy constructor and operator= (rule of three)',
    ],
  },

  {
    key: 'setmap',
    side: 'ds',
    title: 'Pair, Set & Map (STL)',
    intro: 'STL set/map are balanced BSTs (red-black trees), so they keep data sorted by key and do everything in Θ(log n) · unordered_set/map are hash tables: Θ(1) on average but no ordering',
    links: [['Set', '#/learn/data/set'], ['Map', '#/learn/data/map'], ['Pair', '#/learn/data/pair']],
    blocks: [
      ['table', {
        head: ['operation', 'set / map', 'unordered_set / map', 'unsorted vector'],
        rows: [
          ['insert', 'Θ(log n)', 'Θ(1) average · Θ(n) worst', 'Θ(1) amortized (push_back)'],
          ['find / count', 'Θ(log n)', 'Θ(1) average', 'Θ(n)'],
          ['erase(key)', 'Θ(log n)', 'Θ(1) average', 'Θ(n)'],
          ['Iterate over all', 'Θ(n) in ascending order', 'Θ(n) unordered', 'Θ(n) in insertion order'],
          ['lower_bound(x)', 'Θ(log n) (`s.lower_bound`)', 'not available', 'Θ(log n) if sorted'],
        ],
      }],
      ['cards', [
        ['set', 'Stores unique values in ascending order · inserting a duplicate has no effect and returns a `pair<iterator,bool>` with `.second == false`', 'blue'],
        ['map', 'Stores `pair<const Key, Value>` sorted by key · keys are unique · `it->first` is the key, `it->second` is the value', 'blue'],
        ['multiset / multimap', 'Allow duplicate keys · `ms.erase(x)` removes every element equal to x · to remove just one use `ms.erase(ms.find(x))`', 'amber'],
      ]],
      ['code', `map<string,int> cnt;
for (auto &w : words) cnt[w]++;        // key not present yet → creates value 0 then ++
for (auto &p : cnt)                    // iterates in key order
  cout << p.first << " " << p.second << endl;
if (cnt.find("x") != cnt.end()) { }    // checks without creating a new key
if (cnt.count("x")) { }                // 0 or 1
for (auto it = s.begin(); it != s.end(); )
  if (*it % 2) it = s.erase(it); else ++it;   // erase while iterating`],
      ['h', 'How pairs compare'],
      ['table', {
        head: ['Comparison', 'Result', 'Reason'],
        rows: [
          ['(1, 9) < (2, 0)', 'true', 'first differs, so first decides'],
          ['(2, 1) < (2, 5)', 'true', 'first is equal, so compare second'],
          ['(3, "b") < (3, "ab")', 'false', 'second compares strings lexicographically: "ab" < "b"'],
        ],
      }],
      ['p', 'So `sort` on a vector of pairs orders by first, then by second · pairs put into a set/map are ordered the same way'],
      ['cards', [
        ['`m[k]` creates a new key', '`if (m[k] == 0)` inserts k into the map (with value 0) and `m.size()` grows · if you only want to check, use `find` or `count`', 'red'],
        ['`std::lower_bound` on a set is slow', '`lower_bound(s.begin(), s.end(), x)` uses non-random-access iterators, so it is Θ(n) · use `s.lower_bound(x)` instead, which is Θ(log n)', 'red'],
        ['Keys cannot be modified', 'Map keys and set values cannot be changed through an iterator (const); you must erase and insert again', 'amber'],
        ['lower_bound vs upper_bound', '`lower_bound(x)` = first element ≥ x · `upper_bound(x)` = first element > x', 'blue'],
        ['min / max', '`*s.begin()` is the smallest value, `*s.rbegin()` is the largest', 'green'],
        ['Which to choose', 'Need ordering or lower_bound → set/map · only need speed → unordered', 'teal'],
      ]],
      ['note', '`m[k]` is not a lookup: if k is missing it immediately creates k with a default value — "what is the size" questions love to trap you here'],
    ],
    tips: [
      'set/map: insert, find, erase = Θ(log n), and iteration follows key order',
      'unordered_*: Θ(1) average, Θ(n) worst, no ordering',
      '`m[k]` creates the key if it does not exist · check existence with `find` or `count`',
      'pairs compare first, and only if equal compare second',
      'Use `s.lower_bound(x)` (Θ(log n)), not `std::lower_bound` with set iterators (Θ(n))',
    ],
  },

  {
    key: 'stack',
    side: 'ds',
    title: 'Stack',
    intro: 'A stack is LIFO (last in, first out); every operation is Θ(1) · the exam likes to make you trace the stack while converting infix → postfix, evaluating postfix, and checking parentheses',
    links: [['Stack', '#/learn/data/stack']],
    blocks: [
      ['cards', [
        ['push(x)', 'Put on top = vector push_back · Θ(1) amortized', 'blue'],
        ['pop()', 'Remove the top, returns nothing · Θ(1)', 'blue'],
        ['top()', 'Look at the top = `mData[mSize-1]` · Θ(1)', 'blue'],
      ]],
      ['p', 'cp::stack has the same structure as cp::vector (mData, mSize, mCap): the bottom of the stack is `mData[0]` and the top is `mData[mSize-1]` · there are no iterators and no `operator[]`'],
      ['h', 'Evaluating postfix'],
      ['steps', {
        t: 'Evaluate `5 3 2 * + 4 -`',
        i: [
          ['Read 5, 3, 2', 'Numbers, push them all → stack [5, 3, 2]'],
          ['Read *', 'pop b = 2, pop a = 3, push a*b = 6 → [5, 6]'],
          ['Read +', 'pop 6, pop 5, push 11 → [11]'],
          ['Read 4', 'push → [11, 4]'],
          ['Read -', 'pop b = 4, pop a = 11, push a − b = 7 → [7]'],
          ['Done', 'The single remaining value is the answer = 7'],
        ],
      }],
      ['h', 'Converting infix → postfix'],
      ['steps', {
        t: 'Rules (following the course infix2postfix)',
        i: [
          ['operand', 'Append to output immediately'],
          ['New operator p', 'Pop the top operator to output while `priority[top] >= priority[p]` (stop at an open parenthesis), then push p'],
          ['Open parenthesis (', 'Always push'],
          ['Close parenthesis )', 'Pop to output until ( is found, then discard ('],
          ['End of input', 'Pop everything left to output'],
        ],
      }],
      ['table', {
        head: ['Read', 'stack (bottom → top)', 'output'],
        rows: [
          ['A', '', 'A'],
          ['+', '+', 'A'],
          ['B', '+', 'A B'],
          ['*', '+ *', 'A B (* has higher priority than +, so no pop)'],
          ['C', '+ *', 'A B C'],
          ['-', '-', 'A B C * + (pop * and + because ≥)'],
          ['D', '-', 'A B C * + D'],
          ['End', '', 'A B C * + D -'],
        ],
      }],
      ['cards', [
        ['Operand order when popping', 'The first pop gives the right operand (b), the second gives the left (a) → compute a − b, a / b; do not swap them', 'red'],
        ['Use >= not >', 'Operators of equal priority must be popped first, so `A-B+C` → `A B - C +` (left-to-right evaluation)', 'amber'],
        ['Parenthesis checking', 'Push on open, pop on close and the types must match · invalid if a close appears when the stack is empty, the types mismatch, or the stack is not empty at the end', 'green'],
        ['Other uses', 'undo, back button, the recursion call stack, non-recursive DFS, reversing data', 'teal'],
      ]],
      ['note', 'Never call top() or pop() on an empty stack · when tracing, write down the stack state at every step and watch the order of a and b when popping'],
    ],
    tips: [
      'push / pop / top are all Θ(1) (push is amortized because it may expand)',
      'Postfix: number → push · operator → pop b then pop a, compute a op b',
      'Infix → postfix: pop operators with priority ≥ the new one before pushing · always push an open parenthesis',
      'The top of cp::stack is mData[mSize−1]',
      'Parenthesis checking fails in 3 ways: close on empty, type mismatch, leftovers at the end',
    ],
  },

  {
    key: 'queue',
    side: 'ds',
    title: 'Queue (circular array)',
    intro: 'A queue is FIFO: add at the back (push), remove from the front (pop) · cp::queue uses a circular array with mFront so every operation is Θ(1), and the exam likes you to compute positions with % mCap',
    links: [['Queue', '#/learn/data/queue']],
    blocks: [
      ['table', {
        head: ['Version', 'What pop does', 'pop time', 'Problem'],
        rows: [
          ['v0.1 using vector', '`v.erase(v.begin())`', 'Θ(n)', 'slow'],
          ['v0.2 adds mFront', '`mFront++`', 'Θ(1)', 'never reuses space; memory grows with the total number of pushes'],
          ['circular (final version)', '`mFront = (mFront + 1) % mCap`', 'Θ(1)', 'none: space is at most 2 times the largest mSize ever reached'],
        ],
      }],
      ['h', 'Position formulas to memorize'],
      ['table', {
        head: ['What you want', 'Formula'],
        rows: [
          ['front()', '`mData[mFront]`'],
          ['back()', '`mData[(mFront + mSize - 1) % mCap]`'],
          ['Slot where push writes', '`(mFront + mSize) % mCap`'],
          ['Next slot after i', '`(i + 1) % mCap`'],
          ['Slot before i', '`(i - 1 + mCap) % mCap`'],
          ['k-th element from front (k starts at 0)', '`mData[(mFront + k) % mCap]`'],
        ],
      }],
      ['code', `void push(const T& element) {
  ensureCapacity(mSize + 1);
  mData[(mFront + mSize) % mCap] = element;
  mSize++;
}
void pop() {
  mFront = (mFront + 1) % mCap;
  mSize--;
}
void expand(size_t capacity) {
  T *arr = new T[capacity]();
  for (size_t i = 0; i < mSize; i++)
    arr[i] = mData[(mFront + i) % mCap];   // reorder so front is at index 0
  delete [] mData;
  mData = arr;
  mCap = capacity;
  mFront = 0;
}`],
      ['steps', {
        t: 'Example with mCap = 4',
        i: [
          ['push 10, 20, 30, 40', 'mData = [10, 20, 30, 40], mFront = 0, mSize = 4'],
          ['pop, pop', 'mFront = 2, mSize = 2 (front = 30) · the old values are still in the array but no longer count'],
          ['push 50', 'Goes into slot (2 + 2) % 4 = 0 → [50, 20, 30, 40]'],
          ['push 60', 'Goes into slot (2 + 3) % 4 = 1 → [50, 60, 30, 40], mSize = 4 · back = slot (2+4−1) % 4 = 1 = 60'],
          ['push 70', 'Full → expand to 8: copy 30, 40, 50, 60 into slots 0..3, mFront = 0, then put 70 in slot 4'],
        ],
      }],
      ['cards', [
        ['Forgetting % mCap', 'A `back()` written as `mData[mFront + mSize - 1]` is wrong as soon as the data wraps around to the start of the array', 'red'],
        ['expand is not a straight copy', 'When growing, copy in order starting from mFront into index 0 onward, then set mFront = 0 · a slot-by-slot copy gives the wrong order', 'amber'],
        ['Never shrinks', 'pop does not reduce mCap · capacity is at most 2 times the largest number of elements ever held', 'blue'],
        ['Radix sort uses queues', 'Has queue[0..B−1] · works from the rightmost digit (LSD) to the left: enqueue by that digit, then dequeue back from queue 0 → B−1 · Θ(d·(n + B)) with no comparisons at all', 'teal'],
        ['Where it is used', 'BFS, job queue simulation, buffers, radix sort', 'green'],
      ]],
      ['note', 'Remember 3 formulas: front = mData[mFront] · back = mData[(mFront + mSize − 1) % mCap] · push writes at (mFront + mSize) % mCap — and never forget mSize++ / mSize−− each time'],
    ],
    tips: [
      'cp::queue stores mData, mCap, mSize, mFront · every operation is Θ(1) (push is amortized)',
      'back is at (mFront + mSize − 1) % mCap, not mFront + mSize − 1',
      'pop just advances mFront circularly and decreases mSize; it does not actually delete data',
      'expand reorders data so front is at index 0, then sets mFront = 0',
      'Radix sort (LSD) uses B queues, takes Θ(d(n + B)) and is stable',
    ],
  },

  {
    key: 'list',
    side: 'ds',
    title: 'Linked List (cp::list)',
    intro: 'cp::list is a circular doubly linked list with header: insert or erase at any iterator in Θ(1), but reaching the k-th element means walking Θ(k) · the exam likes to make you order the pointer-update lines for insert/erase',
    links: [['Linked list', '#/learn/data/list']],
    blocks: [
      ['flow', ['mHeader', 'A', 'B', 'C', 'back to mHeader']],
      ['cards', [
        ['mHeader', 'A special node that holds no data · when the list is empty its `prev` and `next` point to itself, so there is no need to check for NULL', 'blue'],
        ['begin() / end()', '`begin()` = `mHeader->next` (the first element) · `end()` = `mHeader` itself (the position after the last element)', 'blue'],
        ['front() / back()', '`mHeader->next->data` and `mHeader->prev->data` · both Θ(1) because the list is circular', 'green'],
      ]],
      ['code', `iterator insert(iterator it, const T& element) {   // insert before it
  node *n = new node(element, it.ptr->prev, it.ptr);
  it.ptr->prev->next = n;
  it.ptr->prev = n;
  mSize++;
  return iterator(n);
}
iterator erase(iterator it) {
  iterator tmp(it.ptr->next);
  it.ptr->prev->next = it.ptr->next;
  it.ptr->next->prev = it.ptr->prev;
  delete it.ptr;
  mSize--;
  return tmp;                                      // the element after the erased one
}
void push_back(const T& e)  { insert(end(), e); }
void push_front(const T& e) { insert(begin(), e); }
void pop_back()  { erase(iterator(mHeader->prev)); }`],
      ['steps', {
        t: 'insert(it, x) changes 4 pointers',
        i: [
          ['Create node n', '`n->prev = it.ptr->prev`, `n->next = it.ptr` (via the constructor)'],
          ['Link the left side', '`it.ptr->prev->next = n`'],
          ['Link the right side', '`it.ptr->prev = n` must come after the previous line'],
          ['Finish', '`mSize++` then return iterator(n)'],
        ],
      }],
      ['table', {
        head: ['operation', 'vector', 'cp::list'],
        rows: [
          ['Access the k-th element', 'Θ(1)', 'Θ(k)'],
          ['insert / erase at an iterator', 'Θ(n) (shifting data)', 'Θ(1)'],
          ['push_front / pop_front', 'Θ(n)', 'Θ(1)'],
          ['push_back / pop_back', 'Θ(1) amortized', 'Θ(1)'],
          ['Search for value x', 'Θ(n)', 'Θ(n)'],
          ['size()', 'Θ(1)', 'Θ(1) (stores mSize)'],
          ['Memory per element', 'data only (+ spare slots)', 'data + 2 pointers (+ 1 header node)'],
        ],
      }],
      ['cards', [
        ['Swapping lines breaks it', 'If `it.ptr->prev = n` runs before `it.ptr->prev->next = n`, the later line becomes `n->next = n` because prev has already changed', 'red'],
        ['Iterator after erase', 'The node has been deleted, so the old iterator is invalid · use the returned value `it = l.erase(it);`', 'red'],
        ['insert does not break other iterators', 'Unlike vector: no other nodes are moved, so iterators you hold remain valid', 'green'],
        ['No random access', '`it + 3` and `l[3]` do not work; you must `++it` one step at a time · `std::sort` does not work, use `l.sort()`', 'amber'],
        ['Linked list variants', 'singly: erasing needs the previous node · doubly: can go backwards · circular: fast access to head and tail · header: shorter code, no NULL checks', 'teal'],
      ]],
      ['note', 'erase must first link the node\'s prev and next to each other, then delete and mSize−− — after delete you can no longer read it.ptr->next'],
    ],
    tips: [
      'cp::list = circular doubly linked list with header · end() is mHeader',
      'insert/erase at an iterator Θ(1) · access the k-th element Θ(k)',
      'insert places the new element before it · erase returns an iterator to the next element',
      'The order of pointer-update lines matters: finish using it.ptr->prev before changing it',
      'push_back = insert(end()), push_front = insert(begin()), pop_back = erase(mHeader->prev)',
    ],
  },

  {
    key: 'tree',
    side: 'ds',
    title: 'Binary Tree & Traversal',
    intro: 'The binary tree is the foundation for BST, AVL and heap · the exam asks about height, maximum/minimum node counts, and preorder / inorder / postorder output',
    links: [['Tree traversal', '#/learn/algo/tree-traversal'], ['BST', '#/learn/data/bst']],
    blocks: [
      ['cards', [
        ['height', 'Number of edges from a node down to its deepest leaf · empty tree has height −1 · a single node has height 0 · `h = 1 + max(hL, hR)`', 'blue'],
        ['depth / level', 'Number of edges from the root down to that node (the root has depth 0)', 'blue'],
        ['perfect / complete', 'perfect: every level is full · complete: every level is full except the bottom one, which fills left to right (the shape of a heap)', 'blue'],
      ]],
      ['table', {
        head: ['Question', 'Answer'],
        rows: [
          ['Max nodes in a tree of height h', '2^(h+1) − 1'],
          ['Max nodes at depth k', '2^k'],
          ['Min height with n nodes', '⌊log₂ n⌋'],
          ['Max height with n nodes', 'n − 1 (a long chain)'],
          ['Number of edges', 'n − 1'],
          ['Number of NULL links', 'n + 1'],
        ],
      }],
      ['h', 'Traversal: example tree'],
      ['code', `        A
       / \\
      B   C
     / \\   \\
    D   E   F`],
      ['table', {
        head: ['Type', 'Order', 'Output'],
        rows: [
          ['preorder', 'node → left → right', 'A B D E C F'],
          ['inorder', 'left → node → right', 'D B E A C F'],
          ['postorder', 'left → right → node', 'D E B F C A'],
          ['level-order', 'level by level from top to bottom, using a queue', 'A B C D E F'],
        ],
      }],
      ['code', `int get_height(node *n) {
  if (n == NULL) return -1;
  return 1 + std::max(get_height(n->left), get_height(n->right));
}
void inorder(node *n) {
  if (n == NULL) return;
  inorder(n->left);
  std::cout << n->data << " ";     // move this line up = preorder, down = postorder
  inorder(n->right);
}`],
      ['cards', [
        ['Rebuilding a unique tree', 'preorder + inorder or postorder + inorder (distinct values) · preorder + postorder alone may give several trees', 'green'],
        ['Finding the root from a traversal', 'root = first of preorder = last of postorder, then use its position in inorder to split left/right, and repeat', 'purple'],
        ['Deleting a whole tree needs postorder', 'Children must be deleted before the parent; delete the parent first and you can no longer reach the children', 'amber'],
        ['Height counts edges, not levels', 'This course uses empty tree = −1 and a single node = 0', 'red'],
        ['Every traversal is Θ(n)', 'Each node is visited once', 'teal'],
      ]],
      ['note', 'height = number of edges (empty tree −1, leaf 0) — all AVL, heap and BST formulas use this definition; counting levels instead is off by 1'],
    ],
    tips: [
      'A tree of height h has at most 2^(h+1) − 1 nodes · n nodes have height at least ⌊log₂ n⌋',
      'pre = N L R, in = L N R, post = L R N',
      'root = first of preorder / last of postorder',
      'inorder + (pre or post) determines a unique tree',
      'Empty tree has height −1, a single node has height 0',
    ],
  },

  {
    key: 'bst',
    side: 'ds',
    title: 'Binary Search Tree (map_bst)',
    intro: 'BST: values in the left subtree are smaller than the node and those in the right subtree are larger → find / insert / erase take Θ(h), where h ranges from log n to n − 1 depending on insertion order · cp::map_bst uses this structure',
    links: [['BST', '#/learn/data/bst'], ['Map', '#/learn/data/map'], ['Set', '#/learn/data/set']],
    blocks: [
      ['cards', [
        ['BST rule', 'Every key in the left subtree < the node key < every key in the right subtree (the whole subtree, not just the direct children)', 'blue'],
        ['inorder = ascending order', 'Can be used to check whether a tree really is a BST', 'teal'],
        ['min / max', 'min = go all the way left, max = go all the way right · Θ(h)', 'blue'],
      ]],
      ['table', {
        head: ['operation', 'Balanced / random inserts', 'Worst case (a chain)'],
        rows: [
          ['find', 'Θ(log n)', 'Θ(n)'],
          ['insert', 'Θ(log n)', 'Θ(n)'],
          ['erase', 'Θ(log n)', 'Θ(n)'],
          ['min / max / successor', 'Θ(log n)', 'Θ(n)'],
          ['inorder of the whole tree', 'Θ(n)', 'Θ(n)'],
        ],
      }],
      ['h', 'erase has 3 cases'],
      ['steps', {
        t: 'erase(k)',
        i: [
          ['No children', 'Delete it and set the parent link to NULL'],
          ['One child', 'Make the parent point past it to that child instead'],
          ['Two children', 'Find the successor = the smallest value in the right subtree (cp::map_bst uses this), move it in, then remove the successor, which can have at most a right child'],
        ],
      }],
      ['code', `// insert 50 30 70 20 40 60 80 65 then erase(50)
        50                      60
      /    \\                  /    \\
    30      70      →       30      70
   /  \\    /  \\            /  \\    /  \\
  20  40  60   80         20  40  65   80
            \\
            65
// successor of 50 = leftmost of the right subtree = 60
// 60 moves up to replace it, and its right child 65 moves up into 60's old place`],
      ['cards', [
        ['Inserting sorted data', 'Inserting 1, 2, 3, …, n gives a long chain h = n − 1, so every operation is Θ(n) — the reason AVL exists', 'red'],
        ['Successor of node x', 'Has a right subtree → leftmost of the right subtree · otherwise → walk up until you arrive from a left child; that parent is the successor', 'blue'],
        ['Different insertion order, different shape', 'The same set of values inserted in a different order can give a different tree · the first inserted value is always the root (if nothing is erased)', 'amber'],
        ['Number of distinct BSTs', 'n distinct keys → Catalan number: n = 1, 2, 3, 4, 5 gives 1, 2, 5, 14, 42 shapes', 'teal'],
        ['Preorder alone is enough', 'A BST can be rebuilt from preorder alone, because the inorder is just the sorted values, which you already know', 'green'],
      ]],
      ['note', 'For a node with two children, cp::map_bst uses the successor (the smallest value in the right subtree) — unless the question says otherwise, trace it this way'],
    ],
    tips: [
      'Every main operation is Θ(h) · h = Θ(log n) when balanced, but Θ(n) when inserting sorted data',
      'The inorder of a BST gives values in ascending order',
      'Erasing a node with 2 children → replace with the successor (min of the right subtree)',
      'The successor can have at most a right child, so it is easy to remove',
      'Number of BST shapes for n keys = Catalan: 1, 2, 5, 14, 42',
    ],
  },

  {
    key: 'avl',
    side: 'ds',
    title: 'AVL Tree (map_avl)',
    intro: 'An AVL tree is a BST where every node\'s left and right child heights differ by at most 1, so the height is always Θ(log n) · Part I has counting/drawing AVL trees, and the MCQ asks about rotations and the minimum number of nodes',
    links: [['AVL', '#/learn/data/avl'], ['BST', '#/learn/data/bst']],
    blocks: [
      ['cards', [
        ['AVL condition', 'Every node: |h(right) − h(left)| ≤ 1', 'blue'],
        ['balance in the course code', '`balance_value() = h(right) − h(left)` · empty tree has height −1 · the rule is broken at +2 or −2', 'blue'],
        ['Height', 'h < 1.44 log₂ n → find / insert / erase are always Θ(log n)', 'green'],
      ]],
      ['h', 'The 4 rebalance cases'],
      ['table', {
        head: ['Case', 'balance(r)', 'balance of the taller child', 'Fix with (name in the course code)'],
        rows: [
          ['LL', '−2', 'left child −1 or 0', '`rotate_left_child(r)` (single rotation)'],
          ['RR', '+2', 'right child +1 or 0', '`rotate_right_child(r)` (single rotation)'],
          ['LR', '−2', 'left child +1', '`rotate_right_child(r->left)` then `rotate_left_child(r)`'],
          ['RL', '+2', 'right child −1', '`rotate_left_child(r->right)` then `rotate_right_child(r)`'],
        ],
      }],
      ['code', `node *rotate_left_child(node *r) {     // pull the left child up to become the root
  node *new_root = r->left;
  r->set_left(new_root->right);
  new_root->set_right(r);
  new_root->right->set_height();
  new_root->set_height();
  return new_root;
}
node *rebalance(node *r) {
  if (r == NULL) return r;
  int balance = r->balance_value();
  if (balance == -2) {
    if (r->left->balance_value() == 1)
      r->set_left(rotate_right_child(r->left));   // LR
    r = rotate_left_child(r);
  } else if (balance == 2) {
    if (r->right->balance_value() == -1)
      r->set_right(rotate_left_child(r->right));  // RL
    r = rotate_right_child(r);
  }
  r->set_height();
  return r;
}`],
      ['steps', {
        t: 'Example from the slides: insert 1, 2, 3, 6, 8, 4, 15, 14',
        i: [
          ['1, 2, 3', 'Node 1 gets +2 (RR) → rotate to get 2(1, 3)'],
          ['6', 'Goes right of 3, still balanced'],
          ['8', 'Node 3 gets +2 (RR) → 6 moves up: 2(1, 6(3, 8))'],
          ['4', 'Goes right of 3 · node 2 gets +2 and its right child 6 gets −1 → RL, two rotations, giving 3(2(1), 6(4, 8))'],
          ['15', 'Goes right of 8, still balanced'],
          ['14', 'Goes left of 15 · node 8 gets +2, right child 15 gets −1 → RL gives 14(8, 15) · final result 3(2(1), 6(4, 14(8, 15)))'],
        ],
      }],
      ['table', {
        head: ['Height h', '0', '1', '2', '3', '4', '5'],
        rows: [
          ['Min nodes N(h)', '1', '2', '4', '7', '12', '20'],
          ['Max nodes 2^(h+1) − 1', '1', '3', '7', '15', '31', '63'],
          ['Number of AVL shapes of height exactly h', '1', '3', '15', '315', '108675', '–'],
        ],
      }],
      ['p', 'Formula: <b>N(h) = N(h−1) + N(h−2) + 1</b> with N(0) = 1, N(1) = 2 · number of shapes <b>A(h) = A(h−1)² + 2·A(h−1)·A(h−2)</b> with A(−1) = A(0) = 1 (both children of height h−1, or heights h−1 and h−2 in either of 2 arrangements) · the maximum height of an AVL tree with n nodes is the largest h such that N(h) ≤ n'],
      ['cards', [
        ['Pick the right r', 'After insert, walk up from the insertion point toward the root · the first (lowest) node with ±2 is r; then check the sign of the taller child to choose single or double', 'green'],
        ['Confusing function names', '`rotate_left_child(r)` = pull the left child up to be the root (other textbooks call this a right rotation) · `rotate_right_child(r)` = pull the right child up', 'red'],
        ['insert and erase differ', 'insert: one rebalance (single or double) balances the whole tree · erase: may need rotations at several levels up to the root (Θ(log n) times)', 'amber'],
        ['Example n = 7', 'N(3) = 7 ≤ 7 but N(4) = 12 > 7 → an AVL tree with 7 nodes has height at most 3 · at least ⌊log₂ 7⌋ = 2', 'purple'],
        ['N(h) is like Fibonacci', 'N(h) = F(h+3) − 1 → 1, 2, 4, 7, 12, 20, 33, 54', 'teal'],
      ]],
      ['note', 'LL / RR need one rotation · LR / RL need two — look at the balance signs of r and its taller child; if the signs are opposite it is a double rotation'],
    ],
    tips: [
      'balance = h(right) − h(left) · rule broken at ±2 · empty tree has height −1',
      'Same sign → single rotation · opposite signs → double rotation',
      'rotate_left_child(r) pulls the left child up (used to fix LL)',
      'N(h) = N(h−1) + N(h−2) + 1: 1, 2, 4, 7, 12, 20, 33',
      'insert needs rotation at most at one spot · erase may need several · every operation Θ(log n)',
    ],
  },

  {
    key: 'heap',
    side: 'ds',
    title: 'Binary Heap & Priority Queue',
    intro: 'cp::priority_queue stores a binary heap in an array: top Θ(1), push/pop Θ(log n) via fixUp/fixDown · the exam likes to make you trace the array after push/pop and asks about comparators',
    links: [['Priority queue', '#/learn/data/priority-queue'], ['Heap sort', '#/learn/algo/heap-sort']],
    blocks: [
      ['cards', [
        ['Shape', 'complete binary tree → height ⌊log₂ n⌋, and it fits in an array with no gaps', 'blue'],
        ['Value rule (max-heap)', 'parent ≥ every child → the largest value is at `mData[0]` · siblings are not ordered', 'blue'],
        ['Index (starting at 0)', 'left child `2i+1`, right child `2i+2`, parent `(i-1)/2`', 'teal'],
      ]],
      ['table', {
        head: ['operation', 'Time', 'How'],
        rows: [
          ['top()', 'Θ(1)', '`mData[0]`'],
          ['push(x)', 'Θ(log n)', 'put at the end, then fixUp'],
          ['pop()', 'Θ(log n)', 'move the last element to the root, then fixDown'],
          ['Build from n elements by pushing one at a time', 'Θ(n log n)', 'log 1 + log 2 + … + log n = log n!'],
          ['Build with heapify', 'Θ(n)', 'fixDown from i = n/2 − 1 down to 0'],
          ['Find or erase an arbitrary value', 'Θ(n)', 'a heap is not sorted, so scan the whole array'],
        ],
      }],
      ['code', `void fixUp(size_t idx) {
  T tmp = mData[idx];
  while (idx > 0) {
    size_t p = (idx - 1) / 2;
    if (mLess(tmp, mData[p])) break;      // parent already has higher priority, stop
    mData[idx] = mData[p];
    idx = p;
  }
  mData[idx] = tmp;
}
void fixDown(size_t idx) {
  T tmp = mData[idx];
  size_t c;
  while ((c = 2 * idx + 1) < mSize) {
    if (c + 1 < mSize && mLess(mData[c], mData[c + 1])) c++;  // pick the higher-priority child
    if (mLess(mData[c], tmp)) break;
    mData[idx] = mData[c];
    idx = c;
  }
  mData[idx] = tmp;
}
void pop() { mData[0] = mData[mSize - 1]; mSize--; fixDown(0); }`],
      ['steps', {
        t: 'Example: push 5, 3, 8, 1, 9 into a max-heap, then pop',
        i: [
          ['push 5, 3', '[5, 3]'],
          ['push 8', 'Goes to index 2, parent is 5 · 8 > 5 moves up → [8, 3, 5]'],
          ['push 1', 'Goes to index 3, parent is 3 · no move needed → [8, 3, 5, 1]'],
          ['push 9', 'Goes to index 4 → moves above 3 → moves above 8 → [9, 8, 5, 1, 3]'],
          ['pop()', 'Move 3 to the root → [3, 8, 5, 1] → fixDown: the larger child is 8 > 3, swap → [8, 3, 5, 1]'],
        ],
      }],
      ['cards', [
        ['less gives a max-heap', '`priority_queue<int>` (Comp = less) has the largest value on top · `priority_queue<int, vector<int>, greater<int>>` has the smallest on top', 'red'],
        ['Meaning of mLess(a, b)', 'true means a has lower priority than b · so the comparator `return a.w > b.w;` makes the smallest w come out first (a min-heap by w)', 'amber'],
        ['heapify is Θ(n)', 'Most nodes are near the leaves so fixDown is short; the sum Σ k·2^(h−k) < 2^(h+1) = Θ(n)', 'green'],
        ['fixDown must pick a child first', 'Compare left and right children first (watch the single-child case `c + 1 < mSize`), then compare with tmp', 'amber'],
        ['Leaves of a heap', 'Indices ⌊n/2⌋ to n − 1 are all leaves, which is why heapify starts at n/2 − 1', 'teal'],
        ['Second largest and smallest value', 'The second largest value in a max-heap is at index 1 or 2 · the smallest value is at one of the leaves and needs a Θ(n) search', 'purple'],
      ]],
      ['note', 'push = put at the end then fixUp · pop = move the last element to the root then fixDown · both Θ(log n), while top() is Θ(1) and building from a whole array with heapify is Θ(n)'],
    ],
    tips: [
      'Index starts at 0: children 2i+1, 2i+2 · parent (i−1)/2',
      'priority_queue with less is a max-heap · with greater it is a min-heap',
      'push / pop Θ(log n), top Θ(1), heapify Θ(n), pushing one at a time Θ(n log n)',
      'pop: move the last element to the root, then fixDown choosing the higher-priority child',
      'Leaves are at indices ⌊n/2⌋..n−1 · the smallest value of a max-heap is at a leaf',
    ],
  },

  {
    key: 'hash',
    side: 'ds',
    title: 'Hash Table',
    intro: 'A hash table maps a key to a table slot with h(x), giving find / insert / erase in Θ(1) on average as long as the load factor is controlled · the exam likes to make you trace probing and asks about deletion in open addressing',
    links: [['Hash table', '#/learn/data/hash-table']],
    blocks: [
      ['cards', [
        ['hash function', '`h(x) = x % m` maps a key to a slot 0..m−1 · m is usually chosen to be prime', 'blue'],
        ['load factor α', 'α = n / m (number of items / number of slots) · the smaller α, the fewer collisions', 'blue'],
        ['collision', 'Different keys with the same h(x); there must be a way to handle it', 'blue'],
      ]],
      ['table', {
        head: ['', 'Separate chaining', 'Open addressing'],
        rows: [
          ['Where data is stored', 'Each slot is a bucket (list/vector) of the colliding items', 'All items live in the table; on collision, probe for a new slot'],
          ['α', 'Can exceed 1 (cp::unordered_map sets max = 1.0)', 'Always ≤ 1 (the course sets max = 0.5)'],
          ['Deletion', 'Simply remove it from the bucket', 'Must mark it as deleted; never make it empty'],
          ['Table too full', 'rehash: new size about 2 times, rounded to a prime, then re-insert every item', 'rehash as well'],
        ],
      }],
      ['table', {
        head: ['Probing method', 'Slot checked on attempt j (j = 0, 1, 2, …)', 'Problem'],
        rows: [
          ['linear', '`(h(x) + j) % m`', 'primary clustering: data clumps into long runs, and bigger runs grow faster'],
          ['quadratic', '`(h(x) + j*j) % m`', 'secondary clustering · may fail to find an empty slot if m is not prime or α > 0.5'],
          ['double hashing', '`(h(x) + j*h2(x)) % m`', 'the step size depends on the key, so it fixes secondary clustering'],
        ],
      }],
      ['steps', {
        t: 'Example from the slides: linear probing, h(x) = x % 13, insert 17 32 26 7 4 43 12 11 24',
        i: [
          ['17, 32, 26, 7', 'Go directly into slots 4, 6, 0, 7'],
          ['4', 'h = 4 collides → slot 5'],
          ['43', 'h = 4 collides with 4, 5, 6, 7 → goes into slot 8'],
          ['12, 11', 'Go into slots 12 and 11'],
          ['24', 'h = 11 collides with 11, 12, 0 → goes into slot 1'],
          ['Result', '0:26 1:24 4:17 5:4 6:32 7:7 8:43 11:11 12:12'],
        ],
      }],
      ['cards', [
        ['Deleting by emptying the slot = wrong', 'Delete 7 (slot 7) and set it to empty → searching for 43 starts at 4 → 5 → 6 → 7, hits an empty slot and stops, reporting not found even though 43 is in slot 8', 'red'],
        ['3 slot states', 'empty (never held data: a search stops here) · deleted (held data before: a search keeps going, but insert may reuse this slot) · data', 'green'],
        ['Quadratic and primes', 'If m is prime, the first ⌈m/2⌉ probes never repeat a slot → keeping α ≤ 0.5 guarantees an empty slot is found', 'amber'],
        ['When does an unsuccessful search stop', 'At an empty slot · searching for 39 (h = 0): slots 0, 1 hold other data, slot 2 is empty → not found', 'purple'],
        ['Time', 'Keep α below a constant → find / insert / erase average Θ(1) · worst case (everything collides) Θ(n)', 'blue'],
        ['No ordering', 'Iterating an unordered_map follows bucket order, not key order · if you need order, use map', 'teal'],
      ]],
      ['note', 'In open addressing, never delete by making the slot empty; use a deleted state so that searches do not stop before reaching data that was probed past that slot'],
    ],
    tips: [
      'α = n / m · chaining allows α > 1 · open addressing α ≤ 1 (the course uses max 0.5)',
      'linear (h + j), quadratic (h + j²), double hashing (h + j·h₂), all % m',
      'linear → primary clustering · linear/quadratic → secondary clustering · double hashing fixes it',
      'Open addressing deletes by marking deleted · a search stops only at an empty slot',
      'Θ(1) on average when α is controlled · worst case Θ(n) · rehash takes Θ(n) but happens rarely',
    ],
  },

  // ───────────────────────────── ALGORITHM ─────────────────────────────
  {
    key: 'analysis',
    side: 'algo',
    title: 'Recurrence & Master Method',
    intro: 'Recursive code is analyzed with a recurrence T(n), then solved with a recursion tree or the Master method · Part I has drawing recursion trees, and the MCQ likes matching recurrences to Θ',
    links: [['Complexity', '#/learn/algo/complexity'], ['Merge sort', '#/learn/algo/merge-sort'], ['Binary search', '#/learn/algo/binary-search']],
    blocks: [
      ['steps', {
        t: 'Drawing a recursion tree',
        i: [
          ['node = one call', 'Write the important parameters in the node · the root is the first call'],
          ['children = calls made by that node', 'Order left to right by call order · leaves are base cases'],
          ['Write the actual work of each node', 'Work that is not a recursive call, e.g. a loop of n iterations = n'],
          ['Sum level by level', '(work per level) × (number of levels), or sum as a series'],
        ],
      }],
      ['h', 'Master Method'],
      ['p', 'Applies to <b>T(n) = a·T(n/b) + Θ(n^d)</b> with a ≥ 1, b > 1, d ≥ 0 · let <b>c = log_b a</b> and compare d with c'],
      ['table', {
        head: ['Condition', 'Result', 'Meaning'],
        rows: [
          ['d < c', 'Θ(n^c)', 'work at the leaves (the recursion) dominates'],
          ['d = c', 'Θ(n^d log n)', 'every level does equal work × log n levels'],
          ['d > c', 'Θ(n^d)', 'work at the root dominates'],
        ],
      }],
      ['table', {
        head: ['Recurrence', 'Θ', 'Seen in'],
        rows: [
          ['T(n/2) + 1', 'Θ(log n)', 'binary search, aⁿ by halving'],
          ['T(n/2) + n', 'Θ(n)', 'Master case d > c'],
          ['2T(n/2) + 1', 'Θ(n)', 'finding max by halving, visiting every node'],
          ['2T(n/2) + n', 'Θ(n log n)', 'merge sort, D&C max subarray'],
          ['4T(n/2) + n²', 'Θ(n² log n)', 'Master case d = c'],
          ['10T(n/3) + n²', 'Θ(n^(log₃10))', 'log₃10 ≈ 2.1 > 2'],
          ['7T(n/2) + n²', 'Θ(n^(log₂7)) ≈ Θ(n^2.81)', 'Strassen'],
          ['T(n−1) + 1', 'Θ(n)', 'linear recursion'],
          ['T(n−1) + n', 'Θ(n²)', 'quick sort worst case, selection sort'],
          ['2T(n−1) + 1', 'Θ(2ⁿ)', 'Tower of Hanoi, branching 2 ways reducing by 1'],
          ['T(n−1) + T(n−2) + 1', 'Θ(φⁿ) ≈ Θ(1.618ⁿ)', 'fibonacci without memo'],
        ],
      }],
      ['cards', [
        ['When Master does not apply', '2T(n−1) (reduces by subtraction, not division) · 3T(n/4) + 6T(n/8) + 1 (different subproblem sizes) · 2ⁿT(n/3) + n (a is not constant) → use a recursion tree or substitution', 'red'],
        ['Example 2T(n/4) + n', 'c = log₄2 = 0.5 < d = 1 → Θ(n) · work per level n·(1/2)^i decreases geometrically, total ≤ 2n', 'purple'],
        ['Example 3T(n/3) + n', 'c = 1 = d → Θ(n log n) · every level does n work, with log₃ n levels', 'purple'],
        ['Binary counter (slides)', 'T(i) = 2T(i−1) + 1 and T(0) = n (print n characters at each leaf) → 2ⁿ leaves × n = Θ(n·2ⁿ)', 'amber'],
        ['Remember what a, b, d mean', 'a = number of recursive calls · b = factor the size is divided by · n^d = non-recursive work per node', 'teal'],
      ]],
      ['note', 'Writing `pw(a, n/2) * pw(a, n/2)` (two calls) gives T(n) = 2T(n/2) + 1 = Θ(n), not Θ(log n) — store the result in a variable and multiply it by itself'],
    ],
    tips: [
      'c = log_b a: d < c → n^c · d = c → n^d log n · d > c → n^d',
      '2T(n/2) + n = Θ(n log n) · 2T(n/2) + 1 = Θ(n) · T(n/2) + 1 = Θ(log n)',
      'T(n−1) + n = Θ(n²) · 2T(n−1) + 1 = Θ(2ⁿ) — Master does not apply to subtraction',
      'Recursion tree: node = a call, write the actual work in each node, sum level by level',
      'Count the recursive calls in the code carefully; calling twice with the same argument can change Θ',
    ],
  },

  {
    key: 'brute',
    side: 'algo',
    title: 'Brute Force & Backtracking',
    intro: 'Brute force = enumerate every candidate solution and test it; time = |S| × test time · the exam likes to ask about the number of candidates, how many times a function is called, and the order of the printed output',
    links: [['Permutation', '#/learn/algo/permutation'], ['N-Queen', '#/learn/algo/n-queen']],
    blocks: [
      ['flow', ['Define a candidate solution', 'Define the set S', 'Write a test T(x)', '(If any) objective f(x)', 'Enumerate every x in S', 'Time Θ(|S| · T)']],
      ['table', {
        head: ['What is enumerated', 'Number of candidates', 'Example problems'],
        rows: [
          ['Every pair (i, j)', 'n(n−1)/2 = Θ(n²)', 'pair sum = k, largest difference'],
          ['Every range [i, j]', 'Θ(n²) ranges (Θ(n³) if each is summed directly)', 'max subarray'],
          ['Sequences of length k from 1..n with repetition', 'nᵏ', 'binary strings of length n (2ⁿ)'],
          ['subset', '2ⁿ', 'subset sum, splitting into teams'],
          ['Choose k of n, order ignored', 'C(n, k)', 'combination'],
          ['permutation', 'n!', 'TSP, permutation-based n-queen'],
        ],
      }],
      ['code', `vector<int> V; bool vis[25]; int n;
void perm() {                       // permutations of 1..n
  if (V.size() == n) { show(); return; }
  for (int i = 1; i <= n; i++) {
    if (!vis[i]) {
      vis[i] = 1; V.push_back(i);
      perm();
      vis[i] = 0; V.pop_back();     // restore state (backtrack)
    }
  }
}`],
      ['p', 'Recursion tree of permutations: level k has n!/(n−k)! nodes · leaves = n! · printing n items per leaf gives a total of <b>Θ(n·n!)</b>'],
      ['steps', {
        t: 'Backtracking = brute force + pruning',
        i: [
          ['Choose one position at a time', 'Put a value into the state, then recurse'],
          ['Check before going deeper', 'If the current state already violates a condition (queens attack each other, sum exceeds k), return immediately'],
          ['Undo', 'pop / vis = 0 restores the state before trying the next value'],
        ],
      }],
      ['cards', [
        ['Forgetting to restore state', 'Without `pop_back()` or setting `vis[i] = 0` after the recursive call, the output will be wrong or incomplete', 'red'],
        ['Output order', 'Looping i from small to large produces output in dictionary (lexicographic) order', 'green'],
        ['Pruning does not always change the worst case', 'Pruning is much faster in practice, but the theoretical upper bound can still be Θ(2ⁿ) or Θ(n!)', 'amber'],
        ['n-queen', 'Place 1 queen per row with distinct columns → candidates drop to n! instead of C(n², n) · check diagonals with r − c and r + c', 'purple'],
        ['Feasible n (~10⁸ ops)', 'n! → n ≤ 11 · 2ⁿ → n ≤ 25 · n³ → n ≤ 500 · n² → n ≤ 10⁴', 'teal'],
      ]],
      ['note', 'The number of function calls is not the number of leaves: count nodes at every level of the recursion tree, e.g. include/exclude subsets have 2ⁿ leaves but 2ⁿ⁺¹ − 1 calls in total'],
    ],
    tips: [
      'Brute force time = (number of candidates) × (time to test one)',
      'pairs Θ(n²), subsets 2ⁿ, permutations n!, length-k sequences with repetition nᵏ, combinations C(n, k)',
      'Backtracking: check conditions before going deeper, then restore state after returning',
      'A subset tree has 2ⁿ leaves and 2ⁿ⁺¹ − 1 nodes',
      'Looping from small to large values gives output in dictionary order',
    ],
  },

  {
    key: 'sort',
    side: 'algo',
    title: 'Sorting',
    intro: 'Know the best / average / worst times, stability and in-place property of each method by heart · the exam likes to make you trace the array after round k and asks which input is the worst case',
    links: [['Insertion sort', '#/learn/algo/insertion-sort'], ['Selection sort', '#/learn/algo/selection-sort'], ['Merge sort', '#/learn/algo/merge-sort'], ['Quick sort', '#/learn/algo/quick-sort'], ['Heap sort', '#/learn/algo/heap-sort']],
    blocks: [
      ['h', 'The table to memorize'],
      ['table', {
        head: ['algorithm', 'Best', 'Average', 'Worst', 'stable', 'in-place'],
        rows: [
          ['Selection', 'Θ(n²)', 'Θ(n²)', 'Θ(n²)', 'No', 'Yes'],
          ['Insertion', 'Θ(n) (already sorted)', 'Θ(n²)', 'Θ(n²) (reverse sorted)', 'Yes', 'Yes'],
          ['Shell', 'depends on gaps', 'depends on gaps', 'Θ(n^1.5) (gaps 2ᵏ − 1)', 'No', 'Yes'],
          ['Merge', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n log n)', 'Yes', 'No (uses Θ(n) extra)'],
          ['Quick', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n²)', 'No', 'Yes'],
          ['Heap', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n log n)', 'No', 'Yes'],
          ['Radix (LSD)', 'Θ(d(n + B))', 'Θ(d(n + B))', 'Θ(d(n + B))', 'Yes', 'No (uses queues)'],
        ],
      }],
      ['steps', {
        t: 'Insertion sort [5, 2, 4, 6, 1, 3]',
        i: [
          ['i = 1 insert 2', '[2, 5, 4, 6, 1, 3] (1 shift)'],
          ['i = 2 insert 4', '[2, 4, 5, 6, 1, 3] (1 shift)'],
          ['i = 3 insert 6', 'No move needed (0 shifts)'],
          ['i = 4 insert 1', '[1, 2, 4, 5, 6, 3] (4 shifts)'],
          ['i = 5 insert 3', '[1, 2, 3, 4, 5, 6] (3 shifts) · total 9 = number of inversions'],
        ],
      }],
      ['steps', {
        t: 'Selection sort, course version (move max to the end) [4, 1, 3, 5, 2]',
        i: [
          ['pos = 4', 'max = 5 at index 3, swap with A[4] → [4, 1, 3, 2, 5]'],
          ['pos = 3', 'max = 4 at index 0 → [2, 1, 3, 4, 5]'],
          ['pos = 2', 'max = 3 already in place → [2, 1, 3, 4, 5]'],
          ['pos = 1', 'max = 2 → [1, 2, 3, 4, 5] · always runs n − 1 rounds regardless of the input'],
        ],
      }],
      ['steps', {
        t: 'Quick sort partition (pivot = leftmost) [12, 5, 15, 18, 0, 9, 11, 52]',
        i: [
          ['p = 12', 'j walks from the right looking for an element ≤ 12 · i walks from the left looking for an element ≥ 12'],
          ['Round 1', 'j stops at 11, i stops at 15 → swap → [12, 5, 11, 18, 0, 9, 15, 52]'],
          ['Round 2', 'j stops at 9, i stops at 18 → swap → [12, 5, 11, 9, 0, 18, 15, 52]'],
          ['Round 3', 'j stops at 0 (index 4), i stops at 18 (index 5) → i > j, stop looping'],
          ['Place the pivot', 'Swap d[left] with d[j] → [0, 5, 11, 9, 12, 18, 15, 52] · 12 is now permanently in its correct position'],
        ],
      }],
      ['cards', [
        ['When is quick sort worst', 'pivot = first element and the input is already sorted (or reverse sorted) → every split is 0 and n − 1 → T(n) = T(n−1) + n = Θ(n²)', 'red'],
        ['Insertion sort on nearly sorted data', 'Time Θ(n + number of inversions) · number of shifts = number of inversions (pairs i < j with A[i] > A[j])', 'green'],
        ['What stable means', 'Equal values keep their original order · insertion, merge, radix are stable · selection, quick, heap, shell are not', 'amber'],
        ['Lower bound of comparison sorts', 'Ω(n log n) → merge and heap are already optimal · radix does not compare, so it can be faster', 'blue'],
        ['heap sort = selection + heap', 'Build heap Θ(n), then pop n − 1 times (swap A[0] with the last element, then fixDown), total Θ(n log n)', 'teal'],
      ]],
      ['note', 'If the question says "the data is already sorted": insertion is at its best, Θ(n) · quick (first-element pivot) is at its worst, Θ(n²) · selection, merge, heap do not care what the input looks like'],
    ],
    tips: [
      'Θ(n log n) in every case: merge, heap · quick worst case Θ(n²) · selection Θ(n²) in every case',
      'Insertion best case Θ(n) when already sorted · number of shifts = number of inversions',
      'stable: insertion, merge, radix · not stable: selection, quick, heap, shell',
      'merge sort is not in-place (uses an auxiliary Θ(n) array)',
      'The course selection sort finds the max and swaps it to the end of the range, always n − 1 rounds',
    ],
  },

  {
    key: 'dnc',
    side: 'algo',
    title: 'Divide & Conquer',
    intro: 'Split the problem into non-overlapping subproblems, solve them recursively, then combine the answers · the running time comes from a recurrence, usually solved with the Master method',
    links: [['Binary search', '#/learn/algo/binary-search'], ['Merge sort', '#/learn/algo/merge-sort'], ['Quick sort', '#/learn/algo/quick-sort'], ['Max subarray', '#/learn/algo/max-subarray']],
    blocks: [
      ['flow', ['Divide: split into subproblems', 'Conquer: solve each part recursively', 'Combine: merge the answers']],
      ['table', {
        head: ['algorithm', 'Divide', 'Combine', 'Recurrence', 'Θ'],
        rows: [
          ['binary search', 'continue in one half only', '–', 'T(n/2) + 1', 'log n'],
          ['merge sort', '2 halves', 'merge Θ(n)', '2T(n/2) + n', 'n log n'],
          ['quick sort', 'partition Θ(n)', '–', 'T(k) + T(n−k−1) + n', 'n log n average / n² worst'],
          ['max subarray', '2 halves', 'range crossing the middle Θ(n)', '2T(n/2) + n', 'n log n'],
          ['aⁿ (mod m)', 'n/2', 'square it', 'T(n/2) + 1', 'log n'],
          ['closest pair', 'split by X coordinate', 'check the middle strip Θ(n)', '2T(n/2) + n', 'n log n (sort first)'],
          ['Block matrix multiplication', '8 blocks of n/2', 'additions Θ(n²)', '8T(n/2) + n²', 'n³'],
          ['Strassen', '7 multiplications', 'additions Θ(n²)', '7T(n/2) + n²', 'n^2.807'],
        ],
      }],
      ['code', `int bs(int x) {                  // last index with A[m] <= x (A is sorted)
  int l = 0, r = n - 1, ans = -1;
  while (l <= r) {
    int m = (l + r) / 2;
    if (A[m] <= x) { ans = m; l = m + 1; }
    else r = m - 1;
  }
  return ans;
}
long long pw(long long a, long long b, long long m) {   // a^b mod m
  if (b == 0) return 1 % m;
  long long h = pw(a, b / 2, m);  // called only once
  h = h * h % m;
  if (b % 2 == 1) h = h * (a % m) % m;
  return h;
}`],
      ['h', 'Max subarray with D&C'],
      ['steps', {
        t: 'mss(A[l..r])',
        i: [
          ['Split at m', 'The answer is entirely on the left, entirely on the right, or crosses m'],
          ['Left and right', '2 recursive calls'],
          ['Crossing the middle', 'max suffix of the left side (scan from m leftwards) + max prefix of the right side (scan from m+1 rightwards), Θ(n)'],
          ['Return', 'max of the three → T(n) = 2T(n/2) + n = Θ(n log n)'],
        ],
      }],
      ['cards', [
        ['The crossing range must touch m', 'The left suffix must end at m and the right prefix must start at m + 1; you cannot pick just any range', 'red'],
        ['Duplicate recursive calls', '`pw(a,n/2) * pw(a,n/2)` → 2T(n/2) + 1 = Θ(n) · store `h = pw(a,n/2)` and then `h*h`', 'red'],
        ['Comparing max subarray methods', 'brute Θ(n³) → prefix sum Θ(n²) → D&C Θ(n log n) → Kadane (DP) Θ(n)', 'teal'],
        ['Binary search needs sorted data', 'Unsorted data must be sorted first in Θ(n log n) · for a single search, linear search Θ(n) is cheaper', 'amber'],
        ['merge needs extra space', 'merge sort needs a temporary Θ(n) array · quick sort partitions in place (in-place)', 'blue'],
        ['Counting inversions', 'During merge, when taking an element from the right side first, add (mid − bi + 1) → counts them in Θ(n log n)', 'purple'],
      ]],
      ['note', 'First write the recurrence from the code correctly: how many times it calls itself (a), how much smaller the size gets (b), the work outside the recursive calls (n^d), then apply Master'],
    ],
    tips: [
      'merge sort, max subarray, closest pair: 2T(n/2) + n = Θ(n log n)',
      'binary search and aⁿ by halving: T(n/2) + 1 = Θ(log n)',
      'Strassen 7T(n/2) + n² = Θ(n^2.807) · plain block splitting 8T(n/2) + n² = Θ(n³)',
      'The crossing range of max subarray = max left suffix + max right prefix',
      'D&C subproblems do not overlap; if they do, use DP',
    ],
  },

  {
    key: 'dp',
    side: 'algo',
    title: 'Dynamic Programming',
    intro: 'DP = recursion with overlapping subproblems + optimal substructure, so sub-answers are remembered instead of recomputed · Part I has filling in DP tables, and the MCQ asks about recurrences and running time',
    links: [['Fibonacci (memo)', '#/learn/algo/fibonacci-memo'], ['Fibonacci (table)', '#/learn/algo/fibonacci-table'], ['Binomial', '#/learn/algo/binomial'], ['LCS', '#/learn/algo/lcs'], ['Knapsack', '#/learn/algo/knapsack']],
    blocks: [
      ['cards', [
        ['Overlapping subproblems', 'The same subproblem is called many times, e.g. fib(7) calls fib(3) over and over', 'blue'],
        ['Optimal substructure', 'The optimal answer is built from optimal answers to subproblems', 'blue'],
      ]],
      ['table', {
        head: ['', 'Top-down (memoization)', 'Bottom-up (table)'],
        rows: [
          ['Method', 'recursion + check the table before computing', 'loop to fill the table from small to large'],
          ['Computation order', 'handled by the recursion', 'you must design the loop order yourself'],
          ['Computes only the cells needed', 'Yes', 'fills every cell'],
          ['Reducing memory', 'hard', 'possible (keep only the previous row)'],
        ],
      }],
      ['code', `int memo[100];                       // initialize to -1 first
int fibo_memo(int n) {
  if (n <= 1) return n;
  if (memo[n] != -1) return memo[n];   // already computed
  return memo[n] = fibo_memo(n-1) + fibo_memo(n-2);
}
int fibo_bottom_up(int n) {
  vector<int> F(n + 2);
  F[0] = 0; F[1] = 1;
  for (int i = 2; i <= n; i++) F[i] = F[i-1] + F[i-2];
  return F[n];
}`],
      ['table', {
        head: ['Problem', 'State', 'Recurrence', 'Time'],
        rows: [
          ['Fibonacci', 'F(i)', 'F(i−1) + F(i−2)', 'Θ(n) (without memo Θ(φⁿ))'],
          ['Binomial C(n, k)', 'C(i, j)', 'C(i−1, j−1) + C(i−1, j)', 'Θ(nk)'],
          ['LCS', 'L(i, j) of X[1..i], Y[1..j]', 'characters equal: L(i−1, j−1) + 1 · not equal: max(L(i−1, j), L(i, j−1))', 'Θ(nm)'],
          ['0/1 Knapsack', 'K(i, w)', 'max(K(i−1, w), K(i−1, w − wᵢ) + vᵢ)', 'Θ(nW)'],
          ['Max subarray (Kadane)', 'S(i) = best ending at i', 'max(A[i], S(i−1) + A[i])', 'Θ(n)'],
          ['Matrix chain', 'M(i, j)', 'min over all k of M(i, k) + M(k+1, j) + p₍ᵢ₋₁₎pₖpⱼ', 'Θ(n³)'],
          ['Bellman-Ford', 'D(a, v)', 'min(D(a−1, v), D(a−1, u) + w(u, v))', 'Θ(ne)'],
          ['Floyd-Warshall', 'D_k(i, j)', 'min(D_(k−1)(i, j), D_(k−1)(i, k) + D_(k−1)(k, j))', 'Θ(n³)'],
        ],
      }],
      ['h', 'Example LCS table: X = ABCB (rows), Y = BDCB (columns)'],
      ['table', {
        head: ['', '∅', 'B', 'D', 'C', 'B'],
        rows: [
          ['∅', '0', '0', '0', '0', '0'],
          ['A', '0', '0', '0', '0', '0'],
          ['B', '0', '1', '1', '1', '1'],
          ['C', '0', '1', '1', '2', '2'],
          ['B', '0', '1', '1', '2', '3'],
        ],
      }],
      ['steps', {
        t: 'Designing a DP in 5 steps',
        i: [
          ['Define the state', 'What DP[i][…] means, written clearly as a sentence'],
          ['recurrence', 'Which cells this cell comes from'],
          ['base case', 'The smallest cells whose answers are known immediately'],
          ['Fill order', 'Cells that are needed must always be filled first'],
          ['Answer and time', 'Which cell holds the answer · time = number of cells × work per cell'],
        ],
      }],
      ['cards', [
        ['Knapsack Θ(nW) is not polynomial', 'W is a numeric value, not the input size (pseudo-polynomial) · a very large W makes it very slow', 'amber'],
        ['memo must check before recursing', 'Forget `if (memo[n] != -1) return memo[n];` and it goes back to Θ(φⁿ)', 'red'],
        ['Time = number of cells × work per cell', 'LCS: nm cells × Θ(1) · Matrix chain: n² cells × Θ(n) = Θ(n³)', 'teal'],
        ['How DP differs from D&C', 'D&C subproblems do not overlap (merge sort) · DP subproblems overlap, so they must be remembered', 'blue'],
        ['Recovering the solution', 'LCS: from DP[n][m], if the characters match go diagonally, otherwise go to the larger neighbor · Knapsack: DP[i][w] ≠ DP[i−1][w] means item i was chosen', 'green'],
      ]],
      ['note', 'Before giving a DP running time, count (number of states) × (number of choices per state) — do not answer with just the table size if each cell also loops to find a min/max'],
    ],
    tips: [
      'DP applies when there are overlapping subproblems and optimal substructure',
      'Fib memo Θ(n), C(n, k) Θ(nk), LCS Θ(nm), knapsack Θ(nW), matrix chain Θ(n³)',
      'top-down = recursion + memo · bottom-up = fill the table in the correct order',
      'LCS: equal → diagonal + 1 · not equal → max(up, left)',
      'knapsack Θ(nW) is pseudo-polynomial',
    ],
  },

  {
    key: 'greedy',
    side: 'algo',
    title: 'Greedy',
    intro: 'Greedy picks the best option at each moment and never goes back; simple and fast but correct only for some problems · the exam likes to ask you to choose the right criterion, or find a counterexample for a wrong one',
    links: [['Interval scheduling', '#/learn/algo/interval-scheduling'], ['Fractional knapsack', '#/learn/algo/fractional-knapsack'], ['Prim', '#/learn/algo/prim'], ['Kruskal', '#/learn/algo/kruskal'], ['Dijkstra', '#/learn/algo/dijkstra']],
    blocks: [
      ['cards', [
        ['What greedy is', 'At each step pick what looks best right now and never go back to fix it · you must prove it really gives the optimal answer', 'blue'],
        ['Proof by exchange argument', 'Assume an optimal answer did not make the greedy choice → swap in the greedy choice and the answer gets no worse', 'blue'],
      ]],
      ['table', {
        head: ['Problem', 'Choose by', 'Is greedy correct', 'Time'],
        rows: [
          ['Activity selection', 'earliest finish time first', 'Correct', 'Θ(n log n)'],
          ['Fractional knapsack', 'highest value/weight first (items can be split)', 'Correct', 'Θ(n log n)'],
          ['0/1 knapsack', 'highest value/weight first', 'Wrong → use DP', '–'],
          ['Coin change 1, 2, 5, 10', 'largest coin that still fits', 'Correct (for this set)', 'Θ(number of coin types)'],
          ['Coin change 1, 3, 4', 'largest coin first', 'Wrong: 6 = 4+1+1 (3 coins) but 3+3 uses 2 coins', '–'],
          ['Huffman coding', 'merge the 2 lowest frequencies', 'Correct', 'Θ(n log n)'],
          ['MST (Prim, Kruskal)', 'lightest edge that makes no cycle / crosses the cut', 'Correct', 'Θ(e log n)'],
          ['Dijkstra', 'unfixed node with the smallest distance', 'Correct when weights ≥ 0', 'Θ((n + e) log n)'],
        ],
      }],
      ['steps', {
        t: 'Activity selection (interval scheduling)',
        i: [
          ['Sort by finish time', 'Θ(n log n)'],
          ['Pick the first job', 'The one that finishes earliest'],
          ['Continue', 'Pick the next job that starts ≥ the finish time of the last chosen job, skipping conflicts'],
          ['Done', 'You get the maximum number of jobs'],
        ],
      }],
      ['cards', [
        ['Sorting by start time = wrong', '[1, 10], [2, 3], [4, 5] → picking [1, 10] gives 1 job, but the best is 2', 'red'],
        ['Sorting by shortest length = wrong', '[1, 5], [4, 7], [6, 10] → picks [4, 7] (shortest), which conflicts with both others, giving 1, but the best is 2', 'red'],
        ['Fractional knapsack', 'Capacity 50, items (w, v) = (10, 60), (20, 100), (30, 120), ratios 6, 5, 4 → take the first two fully + 20/30 of the last = 60 + 100 + 80 = 240', 'purple'],
        ['0/1 knapsack, same items', 'Greedy by ratio gives 60 + 100 = 160, but the best is 100 + 120 = 220 → greedy is wrong', 'red'],
        ['Huffman', 'Use a min priority queue: pull the 2 smallest, merge, push back, n − 1 times · a more frequent symbol never gets a longer code than a less frequent one', 'green'],
      ]],
      ['steps', {
        t: 'Huffman: frequencies A5 B9 C12 D13 E16 F45',
        i: [
          ['Merge A + B = 14', 'Left: C12 D13 (14) E16 F45'],
          ['Merge C + D = 25', 'Left: (14) E16 (25) F45'],
          ['Merge 14 + E = 30', 'Left: (25) (30) F45'],
          ['Merge 25 + 30 = 55', 'Left: F45 (55)'],
          ['Merge 45 + 55 = 100', 'This is the root · code lengths: F = 1, C/D/E = 3, A/B = 4 · total 45·1 + 41·3 + 14·4 = 224 bits'],
        ],
      }],
      ['note', 'Greedy needs a justification — activity selection must sort by finish time; start time or length both have counterexamples'],
    ],
    tips: [
      'Activity selection: sort by finish time, pick non-conflicting jobs, Θ(n log n)',
      'Fractional knapsack works with greedy by value/weight · 0/1 knapsack needs DP',
      'Greedy coin change is not correct for every coin set ({1, 3, 4} with 6 is a counterexample)',
      'Prim, Kruskal, Dijkstra, Huffman are all greedy',
      'To refute a greedy rule, find a small counterexample with 2–3 items',
    ],
  },

  {
    key: 'graph',
    side: 'algo',
    title: 'Graph, BFS & DFS',
    intro: 'A graph can be stored as an adjacency matrix or an adjacency list, which changes the running time of BFS/DFS · the exam likes to ask for BFS/DFS visit order, topological order and the running time of each representation',
    links: [['BFS', '#/learn/algo/bfs'], ['DFS', '#/learn/algo/dfs'], ['Topological sort', '#/learn/algo/topological-sort'], ['Connected components', '#/learn/algo/connected-components'], ['Tree traversal', '#/learn/algo/tree-traversal']],
    blocks: [
      ['table', {
        head: ['', 'Adjacency matrix', 'Adjacency list'],
        rows: [
          ['Memory', 'Θ(n²)', 'Θ(n + e)'],
          ['Is there an edge (u, v)', 'Θ(1)', 'Θ(deg u)'],
          ['Iterate over neighbors of u', 'Θ(n)', 'Θ(deg u)'],
          ['BFS / DFS of the whole graph', 'Θ(n²)', 'Θ(n + e)'],
          ['Best for', 'dense graphs (e close to n²)', 'sparse graphs'],
        ],
      }],
      ['steps', {
        t: 'BFS (uses a queue)',
        i: [
          ['Start', 'dist[s] = 0, push s'],
          ['pop u', 'Look at every neighbor v of u'],
          ['If v has not been seen', 'dist[v] = dist[u] + 1, par[v] = u, then push v'],
          ['Repeat until the queue is empty', 'dist = fewest edges from s (unweighted graph)'],
        ],
      }],
      ['p', 'Example: edges A–B, A–C, B–D, C–D, D–E (neighbors visited in alphabetical order) · <b>BFS from A</b>: A, B, C, D, E (dist A0 B1 C1 D2 E3) · <b>recursive DFS from A</b>: A, B, D, C, E'],
      ['table', {
        head: ['Task', 'Method', 'Time (adjacency list)'],
        rows: [
          ['Shortest path in an unweighted graph', 'BFS', 'Θ(n + e)'],
          ['Count connected components', 'DFS/BFS from every unvisited node · count how many times you start a new search', 'Θ(n + e)'],
          ['Find a cycle (undirected)', 'DFS finds an already-visited node that is not its own parent', 'Θ(n + e)'],
          ['Find a cycle (directed)', '3-color DFS: reaching a node still on the current path (gray) = back edge', 'Θ(n + e)'],
          ['Topological sort', 'Kahn (in-degree 0 nodes into a queue) or reverse DFS finish order', 'Θ(n + e)'],
        ],
      }],
      ['steps', {
        t: 'Topological sort with Kahn',
        i: [
          ['Count in-degrees', 'of every node'],
          ['Prepare the queue', 'Put in every node with in-degree = 0'],
          ['pop u into the result', 'Decrease the in-degree of every v with u → v; push any that reach 0'],
          ['Check the result', 'Fewer than n nodes output means the graph has a cycle (not a DAG)'],
        ],
      }],
      ['cards', [
        ['Mark on push, not on pop', 'BFS must set dist/visited when enqueuing, otherwise the same node can enter the queue several times', 'red'],
        ['BFS finds shortest paths only when unweighted', 'With different edge weights you need Dijkstra or Bellman-Ford', 'red'],
        ['Topological order is not unique', 'One DAG can have many orders · an order is valid when u comes before v for every edge u → v', 'amber'],
        ['A matrix slows BFS down', 'You must scan a whole row of n cells to find neighbors → Θ(n²) even when e is small', 'amber'],
        ['Frequently used facts', 'Sum of degrees = 2e · e ≤ n(n−1)/2 (undirected) or n(n−1) (directed) · a tree has n − 1 edges · a DAG always has a topological order', 'teal'],
      ]],
      ['note', 'BFS/DFS running time depends on how the graph is stored: adjacency list Θ(n + e), adjacency matrix Θ(n²) — MCQ choices often include both to confuse you'],
    ],
    tips: [
      'BFS/DFS: list Θ(n + e), matrix Θ(n²)',
      'BFS uses a queue and gives shortest distance in edges · DFS uses a stack/recursion',
      'Topological sort exists only for a DAG and can have many answers',
      'Kahn: in-degree 0 into the queue · fewer than n output means there is a cycle',
      'Directed cycle detection uses 3-color DFS · undirected: look for a visited node that is not the parent',
    ],
  },

  {
    key: 'mst',
    side: 'algo',
    title: 'Minimum Spanning Tree',
    intro: 'An MST is the spanning tree with the minimum total weight in a connected undirected graph · Prim grows the tree one node at a time, while Kruskal picks the lightest edge that does not create a cycle',
    links: [['Prim', '#/learn/algo/prim'], ['Kruskal', '#/learn/algo/kruskal']],
    blocks: [
      ['cards', [
        ['Spanning tree', 'A subgraph that connects every node and is a tree: n − 1 edges, no cycle', 'blue'],
        ['MST', 'The spanning tree with the minimum total edge weight · for connected undirected graphs', 'blue'],
        ['Cut property', 'The lightest edge crossing any cut is always in the MST (if weights are distinct) → the reason Prim and Kruskal are correct', 'green'],
      ]],
      ['table', {
        head: ['', 'Prim', 'Kruskal'],
        rows: [
          ['Idea', 'Grow the tree from a start node, picking the lightest edge leaving the tree', 'Sort edges from light to heavy, add each one if it does not create a cycle'],
          ['Helper structure', 'priority queue (or array)', 'disjoint set (findSet / unionSet)'],
          ['Time', 'Θ(e log n) with a heap · Θ(n²) with an array', 'Θ(e log e) = Θ(e log n) (sorting dominates)'],
          ['While running', 'always a single tree', 'a forest of trees that gradually merge'],
          ['Best for', 'dense graphs (the n² version)', 'sparse graphs'],
        ],
      }],
      ['p', 'Example: edges AB = 1, BC = 2, AC = 3, CD = 4, BD = 5'],
      ['steps', {
        t: 'Kruskal',
        i: [
          ['AB = 1', 'A and B are in different sets → pick it, then union'],
          ['BC = 2', 'C is in a different set → pick it'],
          ['AC = 3', 'A and C are already in the same set (would form a cycle) → skip'],
          ['CD = 4', 'Pick it → we have n − 1 = 3 edges, stop · total weight 7'],
        ],
      }],
      ['steps', {
        t: 'Prim starting at A',
        i: [
          ['Tree {A}', 'Outgoing edges: AB 1, AC 3 → pick AB'],
          ['Tree {A, B}', 'Outgoing: AC 3, BC 2, BD 5 → pick BC'],
          ['Tree {A, B, C}', 'Outgoing: CD 4, BD 5 (AC is already inside) → pick CD'],
          ['Done', 'Total weight 7, the same as Kruskal'],
        ],
      }],
      ['code', `int p[N];                                   // initially p[i] = i
int findSet(int x) {
  if (p[x] == x) return x;
  return p[x] = findSet(p[x]);              // path compression
}
void unionSet(int a, int b) { p[findSet(a)] = findSet(b); }

sort(E.begin(), E.end());                   // E stores (w, u, v), sorted by w
for (auto [w, u, v] : E)
  if (findSet(u) != findSet(v)) { unionSet(u, v); total += w; }`],
      ['cards', [
        ['An MST is not a shortest path tree', 'An MST minimizes the sum of all edges; it does not guarantee that the tree path from s to v is shortest', 'red'],
        ['Negative weights are fine', 'Prim/Kruskal work with negative edges (unlike Dijkstra) · adding a constant to every edge does not change the MST', 'green'],
        ['When the MST is unique', 'If all edge weights are distinct the MST is unique · with repeated weights there may be several, all with the same total', 'amber'],
        ['Cycle property', 'The unique heaviest edge in any cycle is not in the MST', 'teal'],
        ['When Kruskal stops', 'After n − 1 edges, or after all edges are processed (if the graph is disconnected you get a minimum spanning forest)', 'blue'],
      ]],
      ['note', 'Kruskal checks for a cycle with findSet(u) == findSet(v), not by whether u or v has been picked before — both may already be in trees, but different ones, and that edge can still be picked'],
    ],
    tips: [
      'An MST has n − 1 edges · for undirected graphs · negative edges are fine',
      'Prim Θ(e log n) with a heap or Θ(n²) with an array · Kruskal Θ(e log e)',
      'Kruskal uses a disjoint set to detect cycles · Prim uses a priority queue',
      'All weights distinct → the MST is unique',
      'An MST does not give shortest paths between pairs of nodes',
    ],
  },

  {
    key: 'sp',
    side: 'algo',
    title: 'Shortest Path',
    intro: 'Choose the algorithm by graph type: unweighted uses BFS, non-negative weights use Dijkstra, negative edges use Bellman-Ford, all pairs use Floyd-Warshall · Part I has filling in the Bellman-Ford table D(a, v)',
    links: [['Dijkstra', '#/learn/algo/dijkstra'], ['Bellman-Ford', '#/learn/algo/bellman-ford'], ['Floyd-Warshall', '#/learn/algo/floyd-warshall'], ['BFS', '#/learn/algo/bfs']],
    blocks: [
      ['table', {
        head: ['algorithm', 'Problem', 'Negative edges', 'Time'],
        rows: [
          ['BFS', 'single source, unweighted', '–', 'Θ(n + e)'],
          ['Dijkstra', 'single source', 'No', 'Θ((n + e) log n) with a heap · Θ(n²) with an array'],
          ['Bellman-Ford', 'single source', 'Yes, and it can detect negative cycles', 'Θ(ne)'],
          ['Floyd-Warshall', 'all pairs', 'Yes (no negative cycles allowed)', 'Θ(n³)'],
        ],
      }],
      ['steps', {
        t: 'Dijkstra',
        i: [
          ['Initialize', 'dist[s] = 0, the rest ∞ · push (0, s) into a min-heap'],
          ['pop the smallest (d, u)', 'If u is already fixed, skip it · otherwise fix u'],
          ['relax', 'For every u → v: if dist[u] + w < dist[v], update it and push'],
          ['Stop when the heap is empty', 'A fixed node never changes distance again (when there are no negative edges)'],
        ],
      }],
      ['h', 'Bellman-Ford = DP table filling (on Part I)'],
      ['p', '<b>D(a, v)</b> = shortest distance from s to v using at most a edges · D(0, s) = 0 and D(0, any other v) = ∞ · <b>D(a, v) = min( D(a−1, v), min over all u → v of D(a−1, u) + w(u, v) )</b> · the answer is in row a = n − 1'],
      ['p', 'Example (n = 5): s→A 1, s→B 6, s→C 10, A→B 2, B→C 1, C→D 2'],
      ['table', {
        head: ['a', 's', 'A', 'B', 'C', 'D'],
        rows: [
          ['0', '0', '∞', '∞', '∞', '∞'],
          ['1', '0', '1', '6', '10', '∞'],
          ['2', '0', '1', '3', '7', '12'],
          ['3', '0', '1', '3', '4', '9'],
          ['4', '0', '1', '3', '4', '6'],
        ],
      }],
      ['code', `// Floyd-Warshall: D[i][j] starts at w(i,j), D[i][i] = 0, no edge = INF
for (int k = 0; k < n; k++)          // k = intermediate node allowed; must be the outermost loop
  for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
      if (D[i][k] + D[k][j] < D[i][j])
        D[i][j] = D[i][k] + D[k][j];`],
      ['cards', [
        ['Use values from the previous row only', 'Every cell in row a is computed from row a − 1; do not use values just updated in the same row, or the row no longer matches the definition "at most a edges"', 'red'],
        ['Dijkstra breaks with negative edges', 's→A 2, s→B 5, B→A −4, A→C 1: Dijkstra fixes A = 2 and C = 3 before popping B · the real path s→B→A→C = 2, so C is wrong', 'red'],
        ['Detecting negative cycles', 'Bellman-Ford: if computing row a = n still lowers some value from row n − 1, there is a reachable negative cycle · Floyd: some D[i][i] < 0', 'amber'],
        ['Floyd: loop k is outermost', 'D_k(i, j) needs D_(k−1) complete for every pair first; putting k innermost gives wrong results', 'amber'],
        ['Undirected graphs and negative edges', 'A single negative edge in an undirected graph = a negative cycle (you can walk back and forth), so there is no shortest path', 'blue'],
        ['All edges have equal weight', 'Just use BFS, Θ(n + e), faster than Dijkstra', 'teal'],
      ]],
      ['note', 'Fill the Bellman-Ford table one row at a time: cell (a, v) = min( the value above in the same column, the value above for u + w(u, v) for every u with an edge into v )'],
    ],
    tips: [
      'BFS Θ(n + e) · Dijkstra Θ((n + e) log n) · Bellman-Ford Θ(ne) · Floyd Θ(n³)',
      'Dijkstra allows no negative edges · Bellman-Ford and Floyd accept negative edges but no negative cycles',
      'D(a, v) = shortest distance using at most a edges · the answer is in row n − 1',
      'Row n can still decrease → there is a negative cycle',
      'Floyd: loop k (intermediate node) is always outermost',
    ],
  },
];
