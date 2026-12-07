// Visual concept lessons for the 2110328 paper final (Thai, exam-focused).
// Block types: h, p, code, table, cards, flow, steps, note (see src/paper/SPEC.md).

export const LESSONS = [
  // ───────────────────────────── DATA STRUCTURE ─────────────────────────────
  {
    key: 'complexity',
    side: 'ds',
    title: 'Complexity & Big-O',
    intro: 'วัดว่าเวลาทำงานโตเร็วแค่ไหนเมื่อ n ใหญ่ขึ้น โดยไม่สนค่าคงที่ · Part I มีหา Θ ของ code 5 ชิ้น และ MCQ เกือบทุกหัวข้อถามเวลาทำงาน',
    links: [['Complexity visualizer', '#/learn/algo/complexity']],
    blocks: [
      ['h', 'ลำดับการเติบโตที่ต้องจำให้ได้'],
      ['flow', ['Θ(1)', 'Θ(log n)', 'Θ(√n)', 'Θ(n)', 'Θ(n log n)', 'Θ(n²)']],
      ['p', 'ต่อจากนั้นคือ <b>Θ(n²) < Θ(n³) < Θ(2ⁿ) < Θ(n!) < Θ(nⁿ)</b> · log ทุกฐานโตเท่ากัน (`log₂ n = Θ(log₁₀ n)`) แต่ exponential คนละฐานคือคนละ class (`2ⁿ` ไม่ใช่ `Θ(3ⁿ)`)'],
      ['table', {
        head: ['สัญลักษณ์', 'ความหมาย', 'เทียบได้กับ', 'ตัวอย่างที่เป็นจริง'],
        rows: [
          ['O(g)', 'โตไม่เร็วกว่า g (ขอบบน)', '≤', 'n² ∈ O(n³)'],
          ['Ω(g)', 'โตไม่ช้ากว่า g (ขอบล่าง)', '≥', 'n² ∈ Ω(n log n)'],
          ['Θ(g)', 'โตเท่ากับ g (เป็นทั้ง O และ Ω)', '=', '3n² + 5n ∈ Θ(n²)'],
          ['o(g)', 'โตช้ากว่า g อย่างแท้จริง', '<', 'n ∈ o(n log n)'],
          ['ω(g)', 'โตเร็วกว่า g อย่างแท้จริง', '>', '2ⁿ ∈ ω(n¹⁰⁰)'],
        ],
      }],
      ['h', 'รูปแบบ loop ที่ออกสอบบ่อย'],
      ['table', {
        head: ['code', 'จำนวนรอบ', 'Θ'],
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
        t: 'วิธีหา Θ ของ code (Part I)',
        i: [
          ['หาบรรทัดที่ทำบ่อยที่สุด', 'ปกติคือบรรทัดใน loop ชั้นในสุด'],
          ['เขียนจำนวนรอบเป็น Σ', 'ดูว่าขอบเขต loop ในขึ้นกับตัวแปรของ loop นอกหรือไม่'],
          ['ปิดรูปผลรวม', 'ใช้สูตรในตารางถัดไป'],
          ['ตัดค่าคงที่และพจน์ที่เล็กกว่า', '`3n² + 100n + 7` → Θ(n²)'],
          ['เช็ก break / return / if', 'ถ้าจำนวนรอบขึ้นกับข้อมูล ต้องแยก best case กับ worst case'],
        ],
      }],
      ['table', {
        head: ['ผลรวม', 'ค่า', 'Θ'],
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
        ['loop ซ้อนไม่ได้แปลว่า n² เสมอ', 'ถ้า loop ในวิ่ง i รอบ และ i หารครึ่งทุกรอบ ผลรวมเป็นอนุกรมเรขาคณิต ได้ Θ(n) ไม่ใช่ Θ(n log n)', 'red'],
        ['function ที่เรียกใน loop ก็มีต้นทุน', '`v.erase(v.begin())`, `v.insert(v.begin(),x)`, `std::find` = Θ(n) ต่อครั้ง · `s.find(x)` ของ set = Θ(log n) · `v.size()` = Θ(1)', 'amber'],
        ['ส่ง vector แบบ by value', '`void f(vector<int> v)` copy ทั้งก้อน Θ(n) ทุกครั้งที่เรียก ถ้าเรียกใน loop n รอบจะกลายเป็น Θ(n²)', 'amber'],
        ['ตัวอย่าง: i หาร 2 แต่ j วิ่งถึง n', '`for(i=n;i>1;i/=2) for(j=0;j<n;j++) s++;` loop นอก log n รอบ loop ในวิ่ง n เต็มทุกรอบ → Θ(n log n)', 'purple'],
        ['2ⁿ กับ 4ⁿ คนละ class', '`2^(2n) = 4ⁿ` ไม่ใช่ Θ(2ⁿ) · แต่ `log(n²) = 2 log n` ยังเป็น Θ(log n)', 'teal'],
      ]],
      ['note', 'ถ้าโจทย์ถาม Θ ต้องตอบขอบที่แน่นทั้งบนและล่าง ตอบ Θ(n²) ให้ code ที่จริงเป็น Θ(n) ถือว่าผิด แม้ O(n²) จะเป็นจริงก็ตาม'],
    ],
    tips: [
      'ลำดับ: 1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n! < nⁿ',
      'ตัวแปร loop คูณหรือหาร 2 = log n รอบ · loop ในที่ขอบเขตหดครึ่งตาม loop นอก รวมกันได้ Θ(n)',
      '"n² ∈ O(n³)" จริง แต่ "n² ∈ Θ(n³)" ไม่จริง: O คือขอบบน, Ω คือขอบล่าง, Θ ต้องเป็นทั้งสอง',
      'นับต้นทุนของ STL ที่เรียกใน loop ด้วย (erase/insert ต้น vector และ std::find เป็น Θ(n))',
      'MCQ ได้ +1 ผิด −0.5: ตัดเหลือ 2 ตัวเลือกควรเดา (คาดหวัง +0.25) · ยังเหลือ 4 ตัวเลือกควรเว้น (คาดหวัง −0.125)',
    ],
  },

  {
    key: 'vector',
    side: 'ds',
    title: 'Vector (cp::vector)',
    intro: 'vector คือ dynamic array: เข้าถึงตัวไหนก็ได้ใน Θ(1) แต่แทรกหรือลบกลาง array ต้องเลื่อนข้อมูล · ข้อสอบชอบถามเรื่อง mSize กับ mCap, การขยาย 2 เท่า และ iterator ที่ใช้ไม่ได้หลัง expand',
    links: [['Vector', '#/learn/data/vector'], ['Pair', '#/learn/data/pair']],
    blocks: [
      ['h', 'ข้างในมีอะไร'],
      ['cards', [
        ['mData', 'pointer ไปยัง array ที่ `new` ไว้ ขนาด mCap ช่อง', 'blue'],
        ['mSize', 'จำนวนข้อมูลที่ใช้งานจริง = `size()`', 'blue'],
        ['mCap', 'จำนวนช่องที่จองไว้ = `capacity()` · เสมอ mSize ≤ mCap · constructor เริ่มต้นตั้ง mCap = 1', 'blue'],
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
  size_t pos = it - begin();        // เก็บตำแหน่งไว้ก่อน เพราะ expand ทำให้ it ใช้ไม่ได้
  ensureCapacity(mSize + 1);
  for (size_t i = mSize; i > pos; i--) mData[i] = mData[i-1];
  mData[pos] = element;
  mSize++;
  return begin() + pos;
}`],
      ['table', {
        head: ['operation', 'เวลา', 'หมายเหตุ'],
        rows: [
          ['`v[i]`, `at(i)`', 'Θ(1)', '`at` ตรวจขอบเขต, `[]` ไม่ตรวจ'],
          ['`push_back`', 'Θ(1) amortized', 'ครั้งที่ต้อง expand ใช้ Θ(n)'],
          ['`pop_back`', 'Θ(1)', 'แค่ `mSize--`'],
          ['`insert(it, x)` / `erase(it)`', 'Θ(n − pos)', 'ที่หัว Θ(n), ที่ท้าย Θ(1)'],
          ['`size`, `empty`, `capacity`', 'Θ(1)', 'คืนค่าตัวแปรตรง ๆ'],
          ['ค้นหาค่า x (`std::find`)', 'Θ(n)', 'ถ้าเรียงแล้วใช้ binary search Θ(log n)'],
        ],
      }],
      ['h', 'ทำไม push_back เป็น amortized Θ(1)'],
      ['flow', ['cap 1', 'cap 2', 'cap 4', 'cap 8', 'cap 16', '× 2 ไปเรื่อย ๆ']],
      ['p', 'push_back n ครั้ง จำนวนการ copy ตอน expand รวมกัน = 1 + 2 + 4 + … < 2n → <b>เฉลี่ย Θ(1) ต่อครั้ง</b> แต่ push_back ครั้งที่ทำให้ expand ครั้งนั้นเองใช้ Θ(n)'],
      ['cards', [
        ['iterator พังหลัง expand', 'expand สร้าง array ใหม่และ delete ของเดิม iterator, pointer, reference ที่ถือไว้จะชี้ไปที่หน่วยความจำที่ถูกลบ นี่คือเหตุผลที่ insert เก็บ `pos` ไว้ก่อนเรียก ensureCapacity', 'red'],
        ['copy แบบตื้น (rule of three)', 'ถ้าไม่เขียน copy constructor / operator= เอง สองตัวแปรจะใช้ mData ร่วมกัน แก้ตัวหนึ่งอีกตัวเปลี่ยนตาม และ delete ซ้ำตอนทำลาย', 'red'],
        ['pop_back ไม่คืนหน่วยความจำ', 'ลด mSize อย่างเดียว mCap เท่าเดิม', 'amber'],
        ['ensureCapacity(c)', 'ถ้า c > mCap จะขยายเป็น max(c, 2·mCap) ไม่ได้ขยายแค่ +1', 'teal'],
        ['ตัวอย่าง', '`CP::vector<int> v;` (mCap = 1) แล้ว push_back 5 ครั้ง → mCap เปลี่ยน 1 → 2 → 4 → 8 · จบที่ mSize = 5, mCap = 8 · ส่วน `CP::vector<int> w(5);` ได้ mSize = mCap = 5', 'purple'],
      ]],
      ['note', 'insert / erase / push_back ที่ทำให้ expand จะทำให้ iterator เดิมใช้ไม่ได้ — ต้องใช้ iterator ที่ function คืนมา หรือเก็บเป็น index แทน'],
    ],
    tips: [
      'push_back เป็น Θ(1) แบบ amortized ไม่ใช่ทุกครั้ง: ครั้งที่ expand ใช้ Θ(n)',
      'ensureCapacity ขยายเป็น max(ขนาดที่ขอ, 2·mCap)',
      'insert/erase ใช้เวลาตามจำนวนตัวที่อยู่หลังตำแหน่งนั้น: หัว Θ(n), ท้าย Θ(1)',
      'pop_back ลดแค่ mSize · ไม่มีการคืนหน่วยความจำ',
      'class ที่ new หน่วยความจำต้องมี destructor, copy constructor และ operator= (rule of three)',
    ],
  },

  {
    key: 'setmap',
    side: 'ds',
    title: 'Pair, Set & Map (STL)',
    intro: 'set/map ของ STL เป็น BST แบบสมดุล (red-black tree) จึงเก็บข้อมูลเรียงตาม key และทำทุกอย่างใน Θ(log n) · ส่วน unordered_set/map เป็น hash table ได้ Θ(1) เฉลี่ยแต่ไม่มีลำดับ',
    links: [['Set', '#/learn/data/set'], ['Map', '#/learn/data/map'], ['Pair', '#/learn/data/pair']],
    blocks: [
      ['table', {
        head: ['operation', 'set / map', 'unordered_set / map', 'vector ไม่เรียง'],
        rows: [
          ['insert', 'Θ(log n)', 'Θ(1) เฉลี่ย · Θ(n) แย่สุด', 'Θ(1) amortized (push_back)'],
          ['find / count', 'Θ(log n)', 'Θ(1) เฉลี่ย', 'Θ(n)'],
          ['erase(key)', 'Θ(log n)', 'Θ(1) เฉลี่ย', 'Θ(n)'],
          ['วนทุกตัว', 'Θ(n) เรียงจากน้อยไปมาก', 'Θ(n) ไม่เรียง', 'Θ(n) ตามลำดับที่ใส่'],
          ['lower_bound(x)', 'Θ(log n) (`s.lower_bound`)', 'ไม่มี', 'Θ(log n) ถ้าเรียงแล้ว'],
        ],
      }],
      ['cards', [
        ['set', 'เก็บค่าไม่ซ้ำ เรียงจากน้อยไปมาก · insert ค่าซ้ำไม่มีผล คืน `pair<iterator,bool>` ที่ `.second == false`', 'blue'],
        ['map', 'เก็บ `pair<const Key, Value>` เรียงตาม key · key ไม่ซ้ำ · `it->first` คือ key, `it->second` คือค่า', 'blue'],
        ['multiset / multimap', 'เก็บ key ซ้ำได้ · `ms.erase(x)` ลบทุกตัวที่เท่ากับ x · ลบตัวเดียวใช้ `ms.erase(ms.find(x))`', 'amber'],
      ]],
      ['code', `map<string,int> cnt;
for (auto &w : words) cnt[w]++;        // key ยังไม่มี → สร้างค่า 0 แล้ว ++
for (auto &p : cnt)                    // วนตามลำดับ key
  cout << p.first << " " << p.second << endl;
if (cnt.find("x") != cnt.end()) { }    // เช็กโดยไม่สร้าง key ใหม่
if (cnt.count("x")) { }                // 0 หรือ 1
for (auto it = s.begin(); it != s.end(); )
  if (*it % 2) it = s.erase(it); else ++it;   // ลบระหว่างวน`],
      ['h', 'pair เทียบกันอย่างไร'],
      ['table', {
        head: ['เปรียบเทียบ', 'ผล', 'เหตุผล'],
        rows: [
          ['(1, 9) < (2, 0)', 'จริง', 'first ต่างกัน ตัดสินด้วย first'],
          ['(2, 1) < (2, 5)', 'จริง', 'first เท่ากัน ไปเทียบ second'],
          ['(3, "b") < (3, "ab")', 'ไม่จริง', 'second เทียบ string แบบพจนานุกรม "ab" < "b"'],
        ],
      }],
      ['p', '`sort` vector ของ pair จึงเรียงตาม first ก่อน แล้ว second · ใส่ pair ลง set/map ก็เรียงแบบนี้เช่นกัน'],
      ['cards', [
        ['`m[k]` สร้าง key ใหม่', '`if (m[k] == 0)` ทำให้ k ถูกใส่ลง map (ค่า 0) และ `m.size()` เพิ่ม · ถ้าแค่จะเช็กให้ใช้ `find` หรือ `count`', 'red'],
        ['`std::lower_bound` บน set ช้า', '`lower_bound(s.begin(), s.end(), x)` ใช้ iterator ที่ไม่ใช่ random access จึงเป็น Θ(n) · ต้องใช้ `s.lower_bound(x)` ซึ่งเป็น Θ(log n)', 'red'],
        ['แก้ key ไม่ได้', 'key ของ map และค่าใน set แก้ผ่าน iterator ไม่ได้ (const) ต้อง erase แล้ว insert ใหม่', 'amber'],
        ['lower_bound vs upper_bound', '`lower_bound(x)` = ตัวแรกที่ ≥ x · `upper_bound(x)` = ตัวแรกที่ > x', 'blue'],
        ['min / max', '`*s.begin()` คือค่าน้อยสุด, `*s.rbegin()` คือค่ามากสุด', 'green'],
        ['เลือกอะไรดี', 'ต้องการลำดับหรือ lower_bound → set/map · ต้องการเร็วอย่างเดียว → unordered', 'teal'],
      ]],
      ['note', '`m[k]` ไม่ใช่การค้นหา: ถ้าไม่มี k มันจะสร้าง k พร้อมค่า default ทันที — คำถาม "size เป็นเท่าไร" ชอบดักจุดนี้'],
    ],
    tips: [
      'set/map: insert, find, erase = Θ(log n) และวนได้ตามลำดับ key',
      'unordered_*: Θ(1) เฉลี่ย, Θ(n) แย่สุด, ไม่มีลำดับ',
      '`m[k]` สร้าง key ถ้ายังไม่มี · เช็กการมีอยู่ด้วย `find` หรือ `count`',
      'pair เทียบ first ก่อน ถ้าเท่ากันค่อยเทียบ second',
      'ใช้ `s.lower_bound(x)` (Θ(log n)) ไม่ใช่ `std::lower_bound` กับ iterator ของ set (Θ(n))',
    ],
  },

  {
    key: 'stack',
    side: 'ds',
    title: 'Stack',
    intro: 'Stack คือ LIFO (เข้าทีหลังออกก่อน) ทุก operation Θ(1) · ข้อสอบชอบให้ trace stack ระหว่างแปลง infix → postfix, หาค่า postfix และตรวจวงเล็บ',
    links: [['Stack', '#/learn/data/stack']],
    blocks: [
      ['cards', [
        ['push(x)', 'ใส่ไว้บนสุด = push_back ของ vector · Θ(1) amortized', 'blue'],
        ['pop()', 'ลบตัวบนสุด ไม่คืนค่า · Θ(1)', 'blue'],
        ['top()', 'ดูตัวบนสุด = `mData[mSize-1]` · Θ(1)', 'blue'],
      ]],
      ['p', 'cp::stack ใช้โครงเดียวกับ cp::vector (mData, mSize, mCap): ก้น stack คือ `mData[0]` ตัวบนคือ `mData[mSize-1]` · ไม่มี iterator และไม่มี `operator[]`'],
      ['h', 'หาค่า postfix'],
      ['steps', {
        t: 'คำนวณ `5 3 2 * + 4 -`',
        i: [
          ['อ่าน 5, 3, 2', 'เป็นตัวเลข push ทั้งหมด → stack [5, 3, 2]'],
          ['อ่าน *', 'pop b = 2, pop a = 3, push a*b = 6 → [5, 6]'],
          ['อ่าน +', 'pop 6, pop 5, push 11 → [11]'],
          ['อ่าน 4', 'push → [11, 4]'],
          ['อ่าน -', 'pop b = 4, pop a = 11, push a − b = 7 → [7]'],
          ['จบ', 'ค่าที่เหลือตัวเดียวคือคำตอบ = 7'],
        ],
      }],
      ['h', 'แปลง infix → postfix'],
      ['steps', {
        t: 'กติกา (ตาม infix2postfix ของวิชา)',
        i: [
          ['operand', 'ต่อท้าย output ทันที'],
          ['operator ใหม่ p', 'pop operator บนสุดไป output ตราบที่ `priority[top] >= priority[p]` (หยุดเมื่อเจอวงเล็บเปิด) แล้วค่อย push p'],
          ['วงเล็บเปิด (', 'push เสมอ'],
          ['วงเล็บปิด )', 'pop ไป output จนเจอ ( แล้วทิ้ง ( ไป'],
          ['อ่านจบ', 'pop ที่เหลือทั้งหมดไป output'],
        ],
      }],
      ['table', {
        head: ['อ่าน', 'stack (ล่าง → บน)', 'output'],
        rows: [
          ['A', '', 'A'],
          ['+', '+', 'A'],
          ['B', '+', 'A B'],
          ['*', '+ *', 'A B (* สำคัญกว่า + จึงไม่ pop)'],
          ['C', '+ *', 'A B C'],
          ['-', '-', 'A B C * + (pop * และ + เพราะ ≥)'],
          ['D', '-', 'A B C * + D'],
          ['จบ', '', 'A B C * + D -'],
        ],
      }],
      ['cards', [
        ['ลำดับ operand ตอน pop', 'pop ครั้งแรกได้ตัวขวา (b) ครั้งที่สองได้ตัวซ้าย (a) → คำนวณ a − b, a / b ห้ามสลับ', 'red'],
        ['ใช้ >= ไม่ใช่ >', 'operator ที่ priority เท่ากันต้องถูก pop ออกก่อน ทำให้ `A-B+C` → `A B - C +` (คำนวณจากซ้ายไปขวา)', 'amber'],
        ['ตรวจวงเล็บ', 'เปิด push, ปิด pop แล้วชนิดต้องตรงกัน · ผิดเมื่อเจอวงเล็บปิดตอน stack ว่าง, ชนิดไม่ตรง หรืออ่านจบแล้ว stack ไม่ว่าง', 'green'],
        ['ใช้ที่ไหนอีก', 'undo, ปุ่ม back, call stack ของ recursion, DFS แบบไม่ใช้ recursion, กลับลำดับข้อมูล', 'teal'],
      ]],
      ['note', 'ห้ามเรียก top() หรือ pop() ตอน stack ว่าง · เวลา trace ให้เขียนสถานะ stack ทุกขั้น และระวังลำดับ a กับ b ตอน pop'],
    ],
    tips: [
      'push / pop / top เป็น Θ(1) ทั้งหมด (push เป็น amortized เพราะอาจ expand)',
      'postfix: เจอตัวเลข push · เจอ operator pop b แล้ว pop a คำนวณ a op b',
      'infix → postfix: pop operator ที่ priority ≥ ตัวใหม่ก่อน push · วงเล็บเปิด push เสมอ',
      'ตัวบนสุดของ cp::stack คือ mData[mSize−1]',
      'ตรวจวงเล็บ: ผิดได้ 3 แบบ คือ ปิดตอนว่าง, ชนิดไม่ตรง, จบแล้วยังเหลือ',
    ],
  },

  {
    key: 'queue',
    side: 'ds',
    title: 'Queue (circular array)',
    intro: 'Queue คือ FIFO ใส่ที่ท้าย (push) เอาออกที่หน้า (pop) · cp::queue ใช้ circular array กับ mFront ทำให้ทุก operation เป็น Θ(1) และข้อสอบชอบให้คำนวณตำแหน่งด้วย % mCap',
    links: [['Queue', '#/learn/data/queue']],
    blocks: [
      ['table', {
        head: ['เวอร์ชัน', 'pop ทำอะไร', 'เวลา pop', 'ปัญหา'],
        rows: [
          ['v0.1 ใช้ vector', '`v.erase(v.begin())`', 'Θ(n)', 'ช้า'],
          ['v0.2 เพิ่ม mFront', '`mFront++`', 'Θ(1)', 'ไม่เคยใช้พื้นที่ซ้ำ ใช้หน่วยความจำตามจำนวน push ทั้งหมด'],
          ['circular (ฉบับจริง)', '`mFront = (mFront + 1) % mCap`', 'Θ(1)', 'ไม่มี: พื้นที่ไม่เกิน 2 เท่าของ mSize สูงสุดที่เคยมี'],
        ],
      }],
      ['h', 'สูตรตำแหน่งที่ต้องจำ'],
      ['table', {
        head: ['สิ่งที่ต้องการ', 'สูตร'],
        rows: [
          ['front()', '`mData[mFront]`'],
          ['back()', '`mData[(mFront + mSize - 1) % mCap]`'],
          ['ช่องที่ push จะใส่', '`(mFront + mSize) % mCap`'],
          ['ตัวถัดไปของช่อง i', '`(i + 1) % mCap`'],
          ['ตัวก่อนหน้าของช่อง i', '`(i - 1 + mCap) % mCap`'],
          ['ตัวที่ k นับจาก front (k เริ่ม 0)', '`mData[(mFront + k) % mCap]`'],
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
    arr[i] = mData[(mFront + i) % mCap];   // เรียงใหม่ให้ front อยู่ index 0
  delete [] mData;
  mData = arr;
  mCap = capacity;
  mFront = 0;
}`],
      ['steps', {
        t: 'ตัวอย่าง mCap = 4',
        i: [
          ['push 10, 20, 30, 40', 'mData = [10, 20, 30, 40], mFront = 0, mSize = 4'],
          ['pop, pop', 'mFront = 2, mSize = 2 (front = 30) · ค่าเก่ายังอยู่ใน array แต่ไม่นับ'],
          ['push 50', 'ใส่ช่อง (2 + 2) % 4 = 0 → [50, 20, 30, 40]'],
          ['push 60', 'ใส่ช่อง (2 + 3) % 4 = 1 → [50, 60, 30, 40], mSize = 4 · back = ช่อง (2+4−1) % 4 = 1 = 60'],
          ['push 70', 'เต็ม → expand เป็น 8: copy 30, 40, 50, 60 ไปช่อง 0..3, mFront = 0 แล้วใส่ 70 ที่ช่อง 4'],
        ],
      }],
      ['cards', [
        ['ลืม % mCap', '`back()` ที่เขียน `mData[mFront + mSize - 1]` ผิดทันทีที่ข้อมูลวนรอบไปต้น array', 'red'],
        ['expand ไม่ใช่ copy ตรง ๆ', 'ตอนขยายต้อง copy ตามลำดับเริ่มจาก mFront ไปไว้ที่ index 0 แล้วตั้ง mFront = 0 · copy ช่องต่อช่องจะได้ลำดับผิด', 'amber'],
        ['ไม่หดขนาด', 'pop ไม่ลด mCap · ความจุไม่เกิน 2 เท่าของจำนวนข้อมูลสูงสุดที่เคยมี', 'blue'],
        ['Radix sort ใช้ queue', 'มี queue[0..B−1] · ทำจากหลักขวาสุด (LSD) ไปซ้าย: ใส่ตามหลักนั้นแล้วดึงจาก queue 0 → B−1 กลับ · Θ(d·(n + B)) โดยไม่เปรียบเทียบเลย', 'teal'],
        ['ใช้ที่ไหน', 'BFS, จำลอง queue งาน, buffer, radix sort', 'green'],
      ]],
      ['note', 'จำ 3 สูตร: front = mData[mFront] · back = mData[(mFront + mSize − 1) % mCap] · push ใส่ที่ (mFront + mSize) % mCap — และอย่าลืม mSize++ / mSize−− ทุกครั้ง'],
    ],
    tips: [
      'cp::queue เก็บ mData, mCap, mSize, mFront · ทุก operation Θ(1) (push เป็น amortized)',
      'back อยู่ที่ (mFront + mSize − 1) % mCap ไม่ใช่ mFront + mSize − 1',
      'pop แค่เลื่อน mFront แบบวงกลมและลด mSize ไม่ได้ลบข้อมูลจริง',
      'expand เรียงข้อมูลใหม่ให้ front อยู่ที่ index 0 แล้วตั้ง mFront = 0',
      'Radix sort (LSD) ใช้ B queue เวลา Θ(d(n + B)) และ stable',
    ],
  },

  {
    key: 'list',
    side: 'ds',
    title: 'Linked List (cp::list)',
    intro: 'cp::list คือ circular doubly linked list with header: แทรกหรือลบที่ iterator ใดก็ได้ใน Θ(1) แต่เข้าถึงตัวที่ k ต้องเดิน Θ(k) · ข้อสอบชอบให้เรียงบรรทัดเปลี่ยน pointer ตอน insert/erase',
    links: [['Linked list', '#/learn/data/list']],
    blocks: [
      ['flow', ['mHeader', 'A', 'B', 'C', 'วนกลับ mHeader']],
      ['cards', [
        ['mHeader', 'node พิเศษที่ไม่เก็บข้อมูล · ตอน list ว่าง `prev` และ `next` ชี้ตัวเอง จึงไม่ต้องเช็ก NULL', 'blue'],
        ['begin() / end()', '`begin()` = `mHeader->next` (ตัวแรก) · `end()` = `mHeader` เอง (ตำแหน่งหลังตัวสุดท้าย)', 'blue'],
        ['front() / back()', '`mHeader->next->data` และ `mHeader->prev->data` · Θ(1) ทั้งคู่เพราะเป็นวงกลม', 'green'],
      ]],
      ['code', `iterator insert(iterator it, const T& element) {   // แทรกหน้า it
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
  return tmp;                                      // ตัวถัดจากที่ลบ
}
void push_back(const T& e)  { insert(end(), e); }
void push_front(const T& e) { insert(begin(), e); }
void pop_back()  { erase(iterator(mHeader->prev)); }`],
      ['steps', {
        t: 'insert(it, x) เปลี่ยน pointer 4 เส้น',
        i: [
          ['สร้าง node n', '`n->prev = it.ptr->prev`, `n->next = it.ptr` (ผ่าน constructor)'],
          ['ต่อฝั่งซ้าย', '`it.ptr->prev->next = n`'],
          ['ต่อฝั่งขวา', '`it.ptr->prev = n` ต้องทำหลังบรรทัดก่อนหน้า'],
          ['ปิดงาน', '`mSize++` แล้วคืน iterator(n)'],
        ],
      }],
      ['table', {
        head: ['operation', 'vector', 'cp::list'],
        rows: [
          ['เข้าถึงตัวที่ k', 'Θ(1)', 'Θ(k)'],
          ['insert / erase ที่ iterator', 'Θ(n) (เลื่อนข้อมูล)', 'Θ(1)'],
          ['push_front / pop_front', 'Θ(n)', 'Θ(1)'],
          ['push_back / pop_back', 'Θ(1) amortized', 'Θ(1)'],
          ['ค้นหาค่า x', 'Θ(n)', 'Θ(n)'],
          ['size()', 'Θ(1)', 'Θ(1) (เก็บ mSize)'],
          ['หน่วยความจำต่อข้อมูล', 'ข้อมูลอย่างเดียว (+ช่องเผื่อ)', 'ข้อมูล + 2 pointer (+ header 1 node)'],
        ],
      }],
      ['cards', [
        ['สลับบรรทัดแล้วพัง', 'ถ้าทำ `it.ptr->prev = n` ก่อน `it.ptr->prev->next = n` บรรทัดหลังจะกลายเป็น `n->next = n` เพราะ prev ถูกเปลี่ยนไปแล้ว', 'red'],
        ['iterator หลัง erase', 'node ถูก delete แล้ว iterator เดิมใช้ไม่ได้ · ใช้ค่าที่คืนมา `it = l.erase(it);`', 'red'],
        ['insert ไม่ทำให้ iterator อื่นพัง', 'ต่างจาก vector: ไม่มีการย้าย node อื่น iterator ที่ถืออยู่ยังใช้ได้', 'green'],
        ['ไม่มี random access', '`it + 3` และ `l[3]` ใช้ไม่ได้ ต้อง `++it` ทีละขั้น · `std::sort` ใช้ไม่ได้ ต้องใช้ `l.sort()`', 'amber'],
        ['แบบต่าง ๆ ของ linked list', 'singly: ลบต้องรู้ตัวก่อนหน้า · doubly: ย้อนกลับได้ · circular: ถึงหัวและท้ายเร็ว · header: code สั้นไม่ต้องเช็ก NULL', 'teal'],
      ]],
      ['note', 'erase ต้องต่อ prev กับ next ของ node นั้นเข้าหากันก่อน แล้วค่อย delete และ mSize−− — delete ก่อนจะอ่าน it.ptr->next ไม่ได้อีก'],
    ],
    tips: [
      'cp::list = circular doubly linked list with header · end() คือ mHeader',
      'insert/erase ที่ iterator Θ(1) · เข้าถึงตัวที่ k Θ(k)',
      'insert แทรกหน้า it · erase คืน iterator ตัวถัดไป',
      'ลำดับบรรทัดเปลี่ยน pointer สำคัญ: ใช้ it.ptr->prev ให้เสร็จก่อนค่อยเปลี่ยนมัน',
      'push_back = insert(end()), push_front = insert(begin()), pop_back = erase(mHeader->prev)',
    ],
  },

  {
    key: 'tree',
    side: 'ds',
    title: 'Binary Tree & Traversal',
    intro: 'Binary tree เป็นพื้นฐานของ BST, AVL และ heap · ข้อสอบถามความสูง, จำนวน node สูงสุด/ต่ำสุด และผลลัพธ์ของ preorder / inorder / postorder',
    links: [['Tree traversal', '#/learn/algo/tree-traversal'], ['BST', '#/learn/data/bst']],
    blocks: [
      ['cards', [
        ['height', 'จำนวนเส้นเชื่อมจาก node ไปใบที่ลึกที่สุด · ต้นว่างสูง −1 · node เดียวสูง 0 · `h = 1 + max(hL, hR)`', 'blue'],
        ['depth / level', 'จำนวนเส้นเชื่อมจาก root ลงมาถึง node นั้น (root มี depth 0)', 'blue'],
        ['perfect / complete', 'perfect: ทุกชั้นเต็ม · complete: ทุกชั้นเต็มยกเว้นชั้นล่างสุดที่เติมจากซ้ายไปขวา (รูปทรงของ heap)', 'blue'],
      ]],
      ['table', {
        head: ['คำถาม', 'คำตอบ'],
        rows: [
          ['node มากสุดของต้นสูง h', '2^(h+1) − 1'],
          ['node มากสุดที่ depth k', '2^k'],
          ['ความสูงต่ำสุดเมื่อมี n node', '⌊log₂ n⌋'],
          ['ความสูงสูงสุดเมื่อมี n node', 'n − 1 (เป็นสายยาว)'],
          ['จำนวนเส้นเชื่อม', 'n − 1'],
          ['จำนวน link ที่เป็น NULL', 'n + 1'],
        ],
      }],
      ['h', 'Traversal: ต้นไม้ตัวอย่าง'],
      ['code', `        A
       / \\
      B   C
     / \\   \\
    D   E   F`],
      ['table', {
        head: ['แบบ', 'ลำดับ', 'ผลลัพธ์'],
        rows: [
          ['preorder', 'node → ซ้าย → ขวา', 'A B D E C F'],
          ['inorder', 'ซ้าย → node → ขวา', 'D B E A C F'],
          ['postorder', 'ซ้าย → ขวา → node', 'D E B F C A'],
          ['level-order', 'ทีละชั้นจากบนลงล่าง ใช้ queue', 'A B C D E F'],
        ],
      }],
      ['code', `int get_height(node *n) {
  if (n == NULL) return -1;
  return 1 + std::max(get_height(n->left), get_height(n->right));
}
void inorder(node *n) {
  if (n == NULL) return;
  inorder(n->left);
  std::cout << n->data << " ";     // ย้ายบรรทัดนี้ขึ้นบน = preorder, ลงล่าง = postorder
  inorder(n->right);
}`],
      ['cards', [
        ['สร้างต้นไม้คืนได้ต้นเดียว', 'preorder + inorder หรือ postorder + inorder (ค่าไม่ซ้ำ) · preorder + postorder อย่างเดียวอาจได้หลายต้น', 'green'],
        ['หา root จาก traversal', 'root = ตัวแรกของ preorder = ตัวสุดท้ายของ postorder แล้วใช้ตำแหน่งใน inorder แบ่งซ้าย/ขวา ทำซ้ำ', 'purple'],
        ['ลบทั้งต้นต้องใช้ postorder', 'ต้องลบลูกก่อนพ่อ ถ้าลบพ่อก่อนจะเข้าถึงลูกไม่ได้', 'amber'],
        ['height นับเส้นเชื่อม ไม่ใช่ชั้น', 'วิชานี้ใช้ต้นว่าง = −1 และ node เดียว = 0', 'red'],
        ['traversal ทุกแบบ Θ(n)', 'แต่ละ node ถูกเยี่ยมครั้งเดียว', 'teal'],
      ]],
      ['note', 'height = จำนวนเส้นเชื่อม (ต้นว่าง −1, ใบ 0) — สูตรของ AVL, heap และ BST ทั้งหมดใช้นิยามนี้ ถ้านับเป็นจำนวนชั้นจะคลาดไป 1'],
    ],
    tips: [
      'ต้นสูง h มี node ได้มากสุด 2^(h+1) − 1 · n node สูงอย่างน้อย ⌊log₂ n⌋',
      'pre = N L R, in = L N R, post = L R N',
      'root = ตัวแรกของ preorder / ตัวสุดท้ายของ postorder',
      'inorder + (pre หรือ post) ระบุต้นไม้ได้ต้นเดียว',
      'ต้นว่างสูง −1, node เดียวสูง 0',
    ],
  },

  {
    key: 'bst',
    side: 'ds',
    title: 'Binary Search Tree (map_bst)',
    intro: 'BST: ค่าใน subtree ซ้ายน้อยกว่า node และ subtree ขวามากกว่า → find / insert / erase ใช้ Θ(h) โดย h อยู่ระหว่าง log n ถึง n − 1 แล้วแต่ลำดับที่ insert · cp::map_bst ใช้โครงนี้',
    links: [['BST', '#/learn/data/bst'], ['Map', '#/learn/data/map'], ['Set', '#/learn/data/set']],
    blocks: [
      ['cards', [
        ['กฎของ BST', 'ทุก key ใน subtree ซ้าย < key ของ node < ทุก key ใน subtree ขวา (ทั้ง subtree ไม่ใช่แค่ลูกโดยตรง)', 'blue'],
        ['inorder = เรียงจากน้อยไปมาก', 'ใช้ตรวจว่าเป็น BST จริงไหมได้', 'teal'],
        ['min / max', 'min = เดินซ้ายสุด, max = เดินขวาสุด · Θ(h)', 'blue'],
      ]],
      ['table', {
        head: ['operation', 'ต้นสมดุล / ใส่แบบสุ่ม', 'แย่สุด (เป็นสาย)'],
        rows: [
          ['find', 'Θ(log n)', 'Θ(n)'],
          ['insert', 'Θ(log n)', 'Θ(n)'],
          ['erase', 'Θ(log n)', 'Θ(n)'],
          ['min / max / successor', 'Θ(log n)', 'Θ(n)'],
          ['inorder ทั้งต้น', 'Θ(n)', 'Θ(n)'],
        ],
      }],
      ['h', 'erase มี 3 กรณี'],
      ['steps', {
        t: 'erase(k)',
        i: [
          ['ไม่มีลูก', 'ลบทิ้ง แล้วตั้ง link ของพ่อเป็น NULL'],
          ['มีลูก 1 ตัว', 'ให้พ่อชี้ข้ามไปที่ลูกตัวนั้นแทน'],
          ['มีลูก 2 ตัว', 'หา successor = ค่าน้อยสุดใน subtree ขวา (cp::map_bst ใช้ตัวนี้) เอามาแทน แล้วลบ successor ออก ซึ่งมีลูกได้อย่างมากแค่ลูกขวา'],
        ],
      }],
      ['code', `// insert 50 30 70 20 40 60 80 65 แล้ว erase(50)
        50                      60
      /    \\                  /    \\
    30      70      →       30      70
   /  \\    /  \\            /  \\    /  \\
  20  40  60   80         20  40  65   80
            \\
            65
// successor ของ 50 = ซ้ายสุดของ subtree ขวา = 60
// 60 ขึ้นแทน และลูกขวา 65 ของมันขึ้นไปแทนที่เดิมของ 60`],
      ['cards', [
        ['insert ข้อมูลที่เรียงแล้ว', 'insert 1, 2, 3, …, n ได้สายยาว h = n − 1 ทุก operation เป็น Θ(n) — เหตุผลที่ต้องมี AVL', 'red'],
        ['successor ของ node x', 'มี subtree ขวา → ซ้ายสุดของ subtree ขวา · ไม่มี → เดินขึ้นจนกว่าจะขึ้นมาจากลูกซ้าย พ่อตัวนั้นคือ successor', 'blue'],
        ['ลำดับ insert ต่าง รูปต่าง', 'ค่าชุดเดียวกันแต่ลำดับ insert ต่างกันได้ต้นไม้ต่างกัน · ค่าแรกที่ insert เป็น root เสมอ (ถ้าไม่มีการลบ)', 'amber'],
        ['จำนวน BST ที่ต่างกัน', 'key ต่างกัน n ตัว → Catalan number: n = 1, 2, 3, 4, 5 ได้ 1, 2, 5, 14, 42 รูป', 'teal'],
        ['preorder อย่างเดียวพอ', 'BST สร้างคืนได้จาก preorder อย่างเดียว เพราะ inorder คือค่าที่เรียงแล้วซึ่งรู้อยู่แล้ว', 'green'],
      ]],
      ['note', 'node ที่มีลูก 2 ตัว: cp::map_bst ใช้ successor (ค่าน้อยสุดของ subtree ขวา) — ถ้าโจทย์ไม่ได้กำหนดเป็นอย่างอื่น ให้ trace ตามนี้'],
    ],
    tips: [
      'ทุก operation หลักเป็น Θ(h) · h = Θ(log n) ถ้าสมดุล แต่ Θ(n) ถ้า insert ข้อมูลเรียง',
      'inorder ของ BST ได้ค่าเรียงจากน้อยไปมาก',
      'erase ลูก 2 ตัว → แทนด้วย successor (min ของ subtree ขวา)',
      'successor มีลูกได้อย่างมากแค่ฝั่งขวา จึงลบง่าย',
      'จำนวนรูป BST จาก n key = Catalan: 1, 2, 5, 14, 42',
    ],
  },

  {
    key: 'avl',
    side: 'ds',
    title: 'AVL Tree (map_avl)',
    intro: 'AVL คือ BST ที่ทุก node มีความสูงลูกซ้ายกับขวาต่างกันไม่เกิน 1 จึงสูง Θ(log n) เสมอ · Part I มีนับ/วาด AVL และ MCQ ถาม rotation กับจำนวน node ต่ำสุด',
    links: [['AVL', '#/learn/data/avl'], ['BST', '#/learn/data/bst']],
    blocks: [
      ['cards', [
        ['เงื่อนไข AVL', 'ทุก node: |h(ขวา) − h(ซ้าย)| ≤ 1', 'blue'],
        ['balance ใน code วิชา', '`balance_value() = h(right) − h(left)` · ต้นว่างสูง −1 · ผิดกฎเมื่อได้ +2 หรือ −2', 'blue'],
        ['ความสูง', 'h < 1.44 log₂ n → find / insert / erase เป็น Θ(log n) เสมอ', 'green'],
      ]],
      ['h', 'rebalance 4 กรณี'],
      ['table', {
        head: ['กรณี', 'balance(r)', 'balance ลูกฝั่งที่สูง', 'แก้ด้วย (ชื่อใน code วิชา)'],
        rows: [
          ['LL', '−2', 'ลูกซ้าย −1 หรือ 0', '`rotate_left_child(r)` (หมุนครั้งเดียว)'],
          ['RR', '+2', 'ลูกขวา +1 หรือ 0', '`rotate_right_child(r)` (หมุนครั้งเดียว)'],
          ['LR', '−2', 'ลูกซ้าย +1', '`rotate_right_child(r->left)` แล้ว `rotate_left_child(r)`'],
          ['RL', '+2', 'ลูกขวา −1', '`rotate_left_child(r->right)` แล้ว `rotate_right_child(r)`'],
        ],
      }],
      ['code', `node *rotate_left_child(node *r) {     // ดึงลูกซ้ายขึ้นมาเป็น root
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
        t: 'ตัวอย่างจากสไลด์: insert 1, 2, 3, 6, 8, 4, 15, 14',
        i: [
          ['1, 2, 3', 'node 1 ได้ +2 (RR) → หมุน ได้ 2(1, 3)'],
          ['6', 'อยู่ขวาของ 3 ยังสมดุล'],
          ['8', 'node 3 ได้ +2 (RR) → 6 ขึ้นแทน: 2(1, 6(3, 8))'],
          ['4', 'อยู่ขวาของ 3 · node 2 ได้ +2 และลูกขวา 6 ได้ −1 → RL หมุนสองครั้ง ได้ 3(2(1), 6(4, 8))'],
          ['15', 'อยู่ขวาของ 8 ยังสมดุล'],
          ['14', 'อยู่ซ้ายของ 15 · node 8 ได้ +2 ลูกขวา 15 ได้ −1 → RL ได้ 14(8, 15) · ผลสุดท้าย 3(2(1), 6(4, 14(8, 15)))'],
        ],
      }],
      ['table', {
        head: ['ความสูง h', '0', '1', '2', '3', '4', '5'],
        rows: [
          ['node น้อยสุด N(h)', '1', '2', '4', '7', '12', '20'],
          ['node มากสุด 2^(h+1) − 1', '1', '3', '7', '15', '31', '63'],
          ['จำนวนรูปทรง AVL ที่สูง h พอดี', '1', '3', '15', '315', '108675', '–'],
        ],
      }],
      ['p', 'สูตร: <b>N(h) = N(h−1) + N(h−2) + 1</b> โดย N(0) = 1, N(1) = 2 · จำนวนรูปทรง <b>A(h) = A(h−1)² + 2·A(h−1)·A(h−2)</b> โดย A(−1) = A(0) = 1 (ลูกสูง h−1 ทั้งคู่ หรือสูง h−1 กับ h−2 สลับได้ 2 แบบ) · AVL ที่มี n node สูงได้มากสุดเท่ากับ h ที่มากที่สุดซึ่ง N(h) ≤ n'],
      ['cards', [
        ['หา r ให้ถูกตัว', 'หลัง insert ไล่จากจุดที่ใส่ขึ้นไปหา root · node แรก (ต่ำสุด) ที่ได้ ±2 คือ r แล้วดูเครื่องหมายของลูกฝั่งที่สูงเพื่อเลือก single หรือ double', 'green'],
        ['ชื่อ function ชวนสับสน', '`rotate_left_child(r)` = ดึงลูกซ้ายขึ้นมาเป็น root (ตำราอื่นเรียก right rotation) · `rotate_right_child(r)` = ดึงลูกขวาขึ้น', 'red'],
        ['insert กับ erase ต่างกัน', 'insert: rebalance ครั้งเดียว (single หรือ double) ก็สมดุลทั้งต้น · erase: อาจต้องหมุนต่อขึ้นไปหลายระดับจนถึง root (Θ(log n) ครั้ง)', 'amber'],
        ['ตัวอย่าง n = 7', 'N(3) = 7 ≤ 7 แต่ N(4) = 12 > 7 → AVL ที่มี 7 node สูงได้มากสุด 3 · ต่ำสุด ⌊log₂ 7⌋ = 2', 'purple'],
        ['N(h) คล้าย Fibonacci', 'N(h) = F(h+3) − 1 → 1, 2, 4, 7, 12, 20, 33, 54', 'teal'],
      ]],
      ['note', 'LL / RR หมุนครั้งเดียว · LR / RL หมุนสองครั้ง — ดูจากเครื่องหมาย balance ของ r กับลูกฝั่งที่สูง ถ้าเครื่องหมายตรงข้ามกันคือ double rotation'],
    ],
    tips: [
      'balance = h(right) − h(left) · ผิดกฎเมื่อ ±2 · ต้นว่างสูง −1',
      'เครื่องหมายเดียวกัน → single rotation · ตรงข้ามกัน → double rotation',
      'rotate_left_child(r) ดึงลูกซ้ายขึ้นมา (ใช้แก้ LL)',
      'N(h) = N(h−1) + N(h−2) + 1: 1, 2, 4, 7, 12, 20, 33',
      'insert ต้องหมุนอย่างมากจุดเดียว · erase อาจต้องหมุนหลายจุด · ทุก operation Θ(log n)',
    ],
  },

  {
    key: 'heap',
    side: 'ds',
    title: 'Binary Heap & Priority Queue',
    intro: 'cp::priority_queue เก็บ binary heap ใน array: top Θ(1), push/pop Θ(log n) ด้วย fixUp/fixDown · ข้อสอบชอบให้ trace array หลัง push/pop และถามเรื่อง comparator',
    links: [['Priority queue', '#/learn/data/priority-queue'], ['Heap sort', '#/learn/algo/heap-sort']],
    blocks: [
      ['cards', [
        ['รูปร่าง', 'complete binary tree → สูง ⌊log₂ n⌋ และเก็บใน array ได้โดยไม่มีช่องว่าง', 'blue'],
        ['กฎค่า (max-heap)', 'พ่อ ≥ ลูกทุกตัว → ค่ามากสุดอยู่ที่ `mData[0]` · พี่น้องไม่ได้เรียงกัน', 'blue'],
        ['index (เริ่มที่ 0)', 'ลูกซ้าย `2i+1`, ลูกขวา `2i+2`, พ่อ `(i-1)/2`', 'teal'],
      ]],
      ['table', {
        head: ['operation', 'เวลา', 'ทำอย่างไร'],
        rows: [
          ['top()', 'Θ(1)', '`mData[0]`'],
          ['push(x)', 'Θ(log n)', 'ใส่ท้าย แล้ว fixUp'],
          ['pop()', 'Θ(log n)', 'ย้ายตัวท้ายไป root แล้ว fixDown'],
          ['สร้างจาก n ตัวด้วย push ทีละตัว', 'Θ(n log n)', 'log 1 + log 2 + … + log n = log n!'],
          ['สร้างแบบ heapify', 'Θ(n)', 'fixDown จาก i = n/2 − 1 ลงไปถึง 0'],
          ['หาหรือลบค่าใด ๆ', 'Θ(n)', 'heap ไม่ได้เรียง ต้องไล่ทั้ง array'],
        ],
      }],
      ['code', `void fixUp(size_t idx) {
  T tmp = mData[idx];
  while (idx > 0) {
    size_t p = (idx - 1) / 2;
    if (mLess(tmp, mData[p])) break;      // พ่อสำคัญกว่าแล้ว หยุด
    mData[idx] = mData[p];
    idx = p;
  }
  mData[idx] = tmp;
}
void fixDown(size_t idx) {
  T tmp = mData[idx];
  size_t c;
  while ((c = 2 * idx + 1) < mSize) {
    if (c + 1 < mSize && mLess(mData[c], mData[c + 1])) c++;  // เลือกลูกที่สำคัญกว่า
    if (mLess(mData[c], tmp)) break;
    mData[idx] = mData[c];
    idx = c;
  }
  mData[idx] = tmp;
}
void pop() { mData[0] = mData[mSize - 1]; mSize--; fixDown(0); }`],
      ['steps', {
        t: 'ตัวอย่าง: push 5, 3, 8, 1, 9 ลง max-heap แล้ว pop',
        i: [
          ['push 5, 3', '[5, 3]'],
          ['push 8', 'ใส่ index 2 พ่อคือ 5 · 8 > 5 ขึ้นไป → [8, 3, 5]'],
          ['push 1', 'ใส่ index 3 พ่อคือ 3 · ไม่ต้องขยับ → [8, 3, 5, 1]'],
          ['push 9', 'ใส่ index 4 → ขึ้นแทน 3 → ขึ้นแทน 8 → [9, 8, 5, 1, 3]'],
          ['pop()', 'ย้าย 3 ไป root → [3, 8, 5, 1] → fixDown: ลูกที่มากกว่าคือ 8 > 3 สลับ → [8, 3, 5, 1]'],
        ],
      }],
      ['cards', [
        ['less ได้ max-heap', '`priority_queue<int>` (Comp = less) top คือค่ามากสุด · `priority_queue<int, vector<int>, greater<int>>` top คือค่าน้อยสุด', 'red'],
        ['ความหมายของ mLess(a, b)', 'true แปลว่า a สำคัญน้อยกว่า b · comparator `return a.w > b.w;` จึงทำให้ตัวที่ w น้อยออกก่อน (min-heap ตาม w)', 'amber'],
        ['heapify เป็น Θ(n)', 'node ส่วนใหญ่อยู่ใกล้ใบ fixDown สั้น ผลรวม Σ k·2^(h−k) < 2^(h+1) = Θ(n)', 'green'],
        ['fixDown ต้องเลือกลูกก่อน', 'เทียบลูกซ้ายกับขวาก่อน (ระวังกรณีมีลูกตัวเดียว `c + 1 < mSize`) แล้วค่อยเทียบกับ tmp', 'amber'],
        ['ใบของ heap', 'index ⌊n/2⌋ ถึง n − 1 เป็นใบทั้งหมด heapify จึงเริ่มที่ n/2 − 1', 'teal'],
        ['ค่าอันดับ 2 และค่าน้อยสุด', 'ค่ามากเป็นอันดับ 2 ของ max-heap อยู่ที่ index 1 หรือ 2 · ค่าน้อยสุดอยู่ที่ใบใบใดใบหนึ่ง ต้องค้น Θ(n)', 'purple'],
      ]],
      ['note', 'push = ใส่ท้ายแล้ว fixUp · pop = เอาตัวท้ายไปไว้ที่ root แล้ว fixDown · ทั้งคู่ Θ(log n) ส่วน top() Θ(1) และสร้างจาก array ทั้งก้อนด้วย heapify ได้ Θ(n)'],
    ],
    tips: [
      'index เริ่ม 0: ลูก 2i+1, 2i+2 · พ่อ (i−1)/2',
      'priority_queue ใช้ less เป็น max-heap · ใช้ greater เป็น min-heap',
      'push / pop Θ(log n), top Θ(1), heapify Θ(n), push ทีละตัว Θ(n log n)',
      'pop: ย้ายตัวท้ายขึ้น root แล้ว fixDown โดยเลือกลูกที่สำคัญกว่า',
      'ใบอยู่ที่ index ⌊n/2⌋..n−1 · ค่าน้อยสุดของ max-heap อยู่ที่ใบ',
    ],
  },

  {
    key: 'hash',
    side: 'ds',
    title: 'Hash Table',
    intro: 'Hash table แปลง key เป็นตำแหน่งในตารางด้วย h(x) ได้ find / insert / erase Θ(1) เฉลี่ยเมื่อคุม load factor ไว้ · ข้อสอบชอบให้ trace การ probe และถามเรื่องการลบใน open addressing',
    links: [['Hash table', '#/learn/data/hash-table']],
    blocks: [
      ['cards', [
        ['hash function', '`h(x) = x % m` แปลง key เป็นช่อง 0..m−1 · นิยมให้ m เป็นจำนวนเฉพาะ', 'blue'],
        ['load factor α', 'α = n / m (จำนวนข้อมูล / จำนวนช่อง) · α ยิ่งน้อยยิ่งชนน้อย', 'blue'],
        ['collision', 'key ต่างกันแต่ได้ h(x) เดียวกัน ต้องมีวิธีจัดการ', 'blue'],
      ]],
      ['table', {
        head: ['', 'Separate chaining', 'Open addressing'],
        rows: [
          ['เก็บที่ไหน', 'แต่ละช่องเป็น bucket (list/vector) ของข้อมูลที่ชนกัน', 'ทุกข้อมูลอยู่ในตาราง ชนแล้ว probe หาช่องใหม่'],
          ['α', 'เกิน 1 ได้ (cp::unordered_map ตั้ง max = 1.0)', '≤ 1 เสมอ (วิชาตั้ง max = 0.5)'],
          ['การลบ', 'ลบออกจาก bucket ได้เลย', 'ต้อง mark เป็น deleted ห้ามทำให้ว่าง'],
          ['ตารางแน่นเกิน', 'rehash: ขนาดใหม่ประมาณ 2 เท่า ปัดเป็นจำนวนเฉพาะ แล้ว insert ใหม่ทุกตัว', 'rehash เช่นกัน'],
        ],
      }],
      ['table', {
        head: ['วิธี probe', 'ช่องที่ตรวจครั้งที่ j (j = 0, 1, 2, …)', 'ปัญหา'],
        rows: [
          ['linear', '`(h(x) + j) % m`', 'primary clustering: ข้อมูลเกาะเป็นก้อนยาว ก้อนยิ่งใหญ่ยิ่งโต'],
          ['quadratic', '`(h(x) + j*j) % m`', 'secondary clustering · อาจหาช่องว่างไม่เจอถ้า m ไม่ใช่จำนวนเฉพาะหรือ α > 0.5'],
          ['double hashing', '`(h(x) + j*h2(x)) % m`', 'ระยะกระโดดขึ้นกับ key จึงแก้ secondary clustering ได้'],
        ],
      }],
      ['steps', {
        t: 'ตัวอย่างจากสไลด์: linear probing, h(x) = x % 13, ใส่ 17 32 26 7 4 43 12 11 24',
        i: [
          ['17, 32, 26, 7', 'ลงช่อง 4, 6, 0, 7 ตรง ๆ'],
          ['4', 'h = 4 ชน → ช่อง 5'],
          ['43', 'h = 4 ชน 4, 5, 6, 7 → ลงช่อง 8'],
          ['12, 11', 'ลงช่อง 12 และ 11'],
          ['24', 'h = 11 ชน 11, 12, 0 → ลงช่อง 1'],
          ['ผลลัพธ์', '0:26 1:24 4:17 5:4 6:32 7:7 8:43 11:11 12:12'],
        ],
      }],
      ['cards', [
        ['ลบด้วยการทำช่องให้ว่าง = ผิด', 'ลบ 7 (ช่อง 7) แล้วตั้งเป็น empty → ค้น 43 เริ่มที่ 4 → 5 → 6 → 7 เจอช่องว่างจึงหยุด ตอบว่าไม่พบ ทั้งที่ 43 อยู่ช่อง 8', 'red'],
        ['3 สถานะของช่อง', 'empty (ไม่เคยมีข้อมูล: การค้นหยุดที่นี่) · deleted (เคยมี: การค้นเดินต่อ แต่ insert ใช้ช่องนี้ได้) · data', 'green'],
        ['quadratic กับจำนวนเฉพาะ', 'ถ้า m เป็นจำนวนเฉพาะ การ probe ⌈m/2⌉ ครั้งแรกไม่ซ้ำช่องกัน → คุม α ≤ 0.5 จึงมั่นใจว่าหาช่องว่างเจอ', 'amber'],
        ['ค้นไม่เจอหยุดเมื่อไร', 'เจอช่อง empty · ค้น 39 (h = 0): ช่อง 0, 1 มีข้อมูลอื่น ช่อง 2 ว่าง → ไม่พบ', 'purple'],
        ['เวลา', 'α คุมให้ไม่เกินค่าคงที่ → find / insert / erase เฉลี่ย Θ(1) · แย่สุด (ชนหมด) Θ(n)', 'blue'],
        ['ไม่มีลำดับ', 'วน unordered_map ได้ลำดับตาม bucket ไม่ใช่ตาม key · ต้องการลำดับให้ใช้ map', 'teal'],
      ]],
      ['note', 'open addressing ห้ามลบโดยทำช่องให้ว่าง ต้องใช้สถานะ deleted เพื่อไม่ให้การค้นหยุดก่อนถึงข้อมูลที่เคย probe ผ่านช่องนั้นไป'],
    ],
    tips: [
      'α = n / m · chaining มี α > 1 ได้ · open addressing α ≤ 1 (วิชาใช้ max 0.5)',
      'linear (h + j), quadratic (h + j²), double hashing (h + j·h₂) ทั้งหมด % m',
      'linear → primary clustering · linear/quadratic → secondary clustering · double hashing แก้ได้',
      'open addressing ลบด้วยการ mark deleted · การค้นหยุดที่ช่อง empty เท่านั้น',
      'เฉลี่ย Θ(1) เมื่อคุม α · แย่สุด Θ(n) · rehash ใช้ Θ(n) แต่นาน ๆ ครั้ง',
    ],
  },

  // ───────────────────────────── ALGORITHM ─────────────────────────────
  {
    key: 'analysis',
    side: 'algo',
    title: 'Recurrence & Master Method',
    intro: 'code recursive วิเคราะห์ด้วย recurrence T(n) แล้วแก้ด้วย recursion tree หรือ Master method · Part I มีวาด recursion tree และ MCQ ชอบให้จับคู่ recurrence กับ Θ',
    links: [['Complexity', '#/learn/algo/complexity'], ['Merge sort', '#/learn/algo/merge-sort'], ['Binary search', '#/learn/algo/binary-search']],
    blocks: [
      ['steps', {
        t: 'วาด recursion tree',
        i: [
          ['node = การเรียก 1 ครั้ง', 'เขียน parameter ที่สำคัญใน node · root คือการเรียกครั้งแรก'],
          ['ลูก = การเรียกที่ node นั้นทำ', 'เรียงซ้ายไปขวาตามลำดับการเรียก · ใบคือ base case'],
          ['เขียนงานจริงของแต่ละ node', 'งานที่ไม่ใช่การเรียกซ้ำ เช่น loop n รอบ = n'],
          ['รวมทีละชั้น', '(งานต่อชั้น) × (จำนวนชั้น) หรือรวมเป็นอนุกรม'],
        ],
      }],
      ['h', 'Master Method'],
      ['p', 'ใช้ได้กับ <b>T(n) = a·T(n/b) + Θ(n^d)</b> เมื่อ a ≥ 1, b > 1, d ≥ 0 · ให้ <b>c = log_b a</b> แล้วเทียบ d กับ c'],
      ['table', {
        head: ['เงื่อนไข', 'ผล', 'ความหมาย'],
        rows: [
          ['d < c', 'Θ(n^c)', 'งานที่ใบ (การเรียกซ้ำ) ชนะ'],
          ['d = c', 'Θ(n^d log n)', 'ทุกชั้นงานเท่ากัน × log n ชั้น'],
          ['d > c', 'Θ(n^d)', 'งานที่ root ชนะ'],
        ],
      }],
      ['table', {
        head: ['Recurrence', 'Θ', 'พบที่'],
        rows: [
          ['T(n/2) + 1', 'Θ(log n)', 'binary search, aⁿ แบบหารครึ่ง'],
          ['T(n/2) + n', 'Θ(n)', 'Master กรณี d > c'],
          ['2T(n/2) + 1', 'Θ(n)', 'หา max แบบแบ่งครึ่ง, เยี่ยมทุก node'],
          ['2T(n/2) + n', 'Θ(n log n)', 'merge sort, max subarray แบบ D&C'],
          ['4T(n/2) + n²', 'Θ(n² log n)', 'Master กรณี d = c'],
          ['10T(n/3) + n²', 'Θ(n^(log₃10))', 'log₃10 ≈ 2.1 > 2'],
          ['7T(n/2) + n²', 'Θ(n^(log₂7)) ≈ Θ(n^2.81)', 'Strassen'],
          ['T(n−1) + 1', 'Θ(n)', 'recursion เส้นตรง'],
          ['T(n−1) + n', 'Θ(n²)', 'quick sort แย่สุด, selection sort'],
          ['2T(n−1) + 1', 'Θ(2ⁿ)', 'Tower of Hanoi, แตก 2 ทางลดทีละ 1'],
          ['T(n−1) + T(n−2) + 1', 'Θ(φⁿ) ≈ Θ(1.618ⁿ)', 'fibonacci แบบไม่ memo'],
        ],
      }],
      ['cards', [
        ['Master ใช้ไม่ได้', '2T(n−1) (ลดแบบลบ ไม่ใช่หาร) · 3T(n/4) + 6T(n/8) + 1 (ขนาดย่อยต่างกัน) · 2ⁿT(n/3) + n (a ไม่คงที่) → ใช้ recursion tree หรือ substitution', 'red'],
        ['ตัวอย่าง 2T(n/4) + n', 'c = log₄2 = 0.5 < d = 1 → Θ(n) · งานต่อชั้น n·(1/2)^i ลดแบบเรขาคณิต รวม ≤ 2n', 'purple'],
        ['ตัวอย่าง 3T(n/3) + n', 'c = 1 = d → Θ(n log n) · ทุกชั้นงาน n มี log₃ n ชั้น', 'purple'],
        ['binary counter (สไลด์)', 'T(i) = 2T(i−1) + 1 และ T(0) = n (พิมพ์ n ตัวที่ใบ) → 2ⁿ ใบ × n = Θ(n·2ⁿ)', 'amber'],
        ['จำความหมายของ a, b, d', 'a = จำนวนครั้งที่เรียกตัวเอง · b = ขนาดหารด้วยเท่าไร · n^d = งานนอก recursion ต่อ node', 'teal'],
      ]],
      ['note', 'เขียน `pw(a, n/2) * pw(a, n/2)` (เรียกสองครั้ง) จะได้ T(n) = 2T(n/2) + 1 = Θ(n) ไม่ใช่ Θ(log n) — ต้องเก็บผลไว้ในตัวแปรแล้วคูณกันเอง'],
    ],
    tips: [
      'c = log_b a: d < c → n^c · d = c → n^d log n · d > c → n^d',
      '2T(n/2) + n = Θ(n log n) · 2T(n/2) + 1 = Θ(n) · T(n/2) + 1 = Θ(log n)',
      'T(n−1) + n = Θ(n²) · 2T(n−1) + 1 = Θ(2ⁿ) — Master ใช้กับแบบลบไม่ได้',
      'recursion tree: node = การเรียก, เขียนงานจริงในแต่ละ node, รวมทีละชั้น',
      'นับจำนวนการเรียกซ้ำใน code ให้ดี การเรียกซ้ำสองครั้งด้วยค่าเดียวกันเปลี่ยน Θ ได้',
    ],
  },

  {
    key: 'brute',
    side: 'algo',
    title: 'Brute Force & Backtracking',
    intro: 'Brute force = ไล่ทุก candidate solution แล้วทดสอบ เวลา = |S| × เวลาทดสอบ · ข้อสอบชอบถามจำนวน candidate, จำนวนครั้งที่ function ถูกเรียก และลำดับผลลัพธ์ที่พิมพ์',
    links: [['Permutation', '#/learn/algo/permutation'], ['N-Queen', '#/learn/algo/n-queen']],
    blocks: [
      ['flow', ['นิยาม candidate solution', 'กำหนด set S', 'เขียน test T(x)', '(ถ้ามี) objective f(x)', 'ไล่ทุก x ใน S', 'เวลา Θ(|S| · T)']],
      ['table', {
        head: ['สิ่งที่ไล่', 'จำนวน candidate', 'ตัวอย่างโจทย์'],
        rows: [
          ['ทุกคู่ (i, j)', 'n(n−1)/2 = Θ(n²)', 'pair sum = k, ผลต่างมากสุด'],
          ['ทุกช่วง [i, j]', 'Θ(n²) ช่วง (รวมแบบตรง ๆ Θ(n³))', 'max subarray'],
          ['ลำดับยาว k จาก 1..n ซ้ำได้', 'nᵏ', 'binary string ยาว n (2ⁿ)'],
          ['subset', '2ⁿ', 'subset sum, แบ่งทีม'],
          ['เลือก k จาก n ไม่สนลำดับ', 'C(n, k)', 'combination'],
          ['permutation', 'n!', 'TSP, n-queen แบบ permutation'],
        ],
      }],
      ['code', `vector<int> V; bool vis[25]; int n;
void perm() {                       // permutation ของ 1..n
  if (V.size() == n) { show(); return; }
  for (int i = 1; i <= n; i++) {
    if (!vis[i]) {
      vis[i] = 1; V.push_back(i);
      perm();
      vis[i] = 0; V.pop_back();     // คืน state (backtrack)
    }
  }
}`],
      ['p', 'recursion tree ของ permutation: ชั้นที่ k มี n!/(n−k)! node · ใบ = n! · ถ้าพิมพ์ใบละ n ตัว รวม <b>Θ(n·n!)</b>'],
      ['steps', {
        t: 'Backtracking = brute force + ตัดกิ่ง',
        i: [
          ['เลือกทีละตำแหน่ง', 'ใส่ค่าลง state แล้วเรียกซ้ำ'],
          ['เช็กก่อนลงลึก', 'ถ้า state ตอนนี้ผิดเงื่อนไขแล้ว (queen กินกัน, ผลรวมเกิน k) return ทันที'],
          ['ย้อนกลับ', 'pop / vis = 0 คืน state ก่อนลองค่าถัดไป'],
        ],
      }],
      ['cards', [
        ['ลืมคืน state', 'ไม่ `pop_back()` หรือไม่ตั้ง `vis[i] = 0` หลังเรียกซ้ำ ผลลัพธ์จะผิดหรือขาด', 'red'],
        ['ลำดับผลลัพธ์', 'loop i จากน้อยไปมาก ผลลัพธ์ออกมาเรียงตามพจนานุกรม (lexicographic)', 'green'],
        ['ตัดกิ่งไม่เปลี่ยน worst case เสมอไป', 'pruning เร็วขึ้นมากในทางปฏิบัติ แต่ขอบบนทางทฤษฎียังเป็น Θ(2ⁿ) หรือ Θ(n!) ได้', 'amber'],
        ['n-queen', 'วาง 1 queen ต่อแถว คอลัมน์ไม่ซ้ำ → candidate เหลือ n! แทน C(n², n) · ตรวจแนวทแยงด้วย r − c และ r + c', 'purple'],
        ['ขนาด n ที่ไหว (~10⁸ ops)', 'n! → n ≤ 11 · 2ⁿ → n ≤ 25 · n³ → n ≤ 500 · n² → n ≤ 10⁴', 'teal'],
      ]],
      ['note', 'จำนวนการเรียก function ไม่เท่ากับจำนวนใบ: ต้องนับ node ทุกชั้นของ recursion tree เช่น subset แบบเลือก/ไม่เลือก มี 2ⁿ ใบ แต่เรียกทั้งหมด 2ⁿ⁺¹ − 1 ครั้ง'],
    ],
    tips: [
      'เวลา brute force = (จำนวน candidate) × (เวลาทดสอบ 1 ตัว)',
      'คู่ Θ(n²), subset 2ⁿ, permutation n!, ลำดับยาว k ซ้ำได้ nᵏ, combination C(n, k)',
      'backtracking: เช็กเงื่อนไขก่อนลงลึก แล้วคืน state หลังกลับขึ้นมา',
      'subset tree มี 2ⁿ ใบ และ 2ⁿ⁺¹ − 1 node',
      'loop จากค่าน้อยไปมากให้ผลลัพธ์เรียงตามพจนานุกรม',
    ],
  },

  {
    key: 'sort',
    side: 'algo',
    title: 'Sorting',
    intro: 'ต้องจำเวลา best / average / worst, ความ stable และ in-place ของแต่ละวิธีให้ขึ้นใจ · ข้อสอบชอบให้ trace array หลังรอบที่ k และถามว่า input แบบไหนเป็นกรณีแย่สุด',
    links: [['Insertion sort', '#/learn/algo/insertion-sort'], ['Selection sort', '#/learn/algo/selection-sort'], ['Merge sort', '#/learn/algo/merge-sort'], ['Quick sort', '#/learn/algo/quick-sort'], ['Heap sort', '#/learn/algo/heap-sort']],
    blocks: [
      ['h', 'ตารางที่ต้องจำ'],
      ['table', {
        head: ['algorithm', 'ดีสุด', 'เฉลี่ย', 'แย่สุด', 'stable', 'in-place'],
        rows: [
          ['Selection', 'Θ(n²)', 'Θ(n²)', 'Θ(n²)', 'ไม่', 'ใช่'],
          ['Insertion', 'Θ(n) (เรียงแล้ว)', 'Θ(n²)', 'Θ(n²) (เรียงกลับ)', 'ใช่', 'ใช่'],
          ['Shell', 'ขึ้นกับ gap', 'ขึ้นกับ gap', 'Θ(n^1.5) (gap 2ᵏ − 1)', 'ไม่', 'ใช่'],
          ['Merge', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n log n)', 'ใช่', 'ไม่ (ใช้ Θ(n) เพิ่ม)'],
          ['Quick', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n²)', 'ไม่', 'ใช่'],
          ['Heap', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n log n)', 'ไม่', 'ใช่'],
          ['Radix (LSD)', 'Θ(d(n + B))', 'Θ(d(n + B))', 'Θ(d(n + B))', 'ใช่', 'ไม่ (ใช้ queue)'],
        ],
      }],
      ['steps', {
        t: 'Insertion sort [5, 2, 4, 6, 1, 3]',
        i: [
          ['i = 1 แทรก 2', '[2, 5, 4, 6, 1, 3] (shift 1)'],
          ['i = 2 แทรก 4', '[2, 4, 5, 6, 1, 3] (shift 1)'],
          ['i = 3 แทรก 6', 'ไม่ต้องขยับ (shift 0)'],
          ['i = 4 แทรก 1', '[1, 2, 4, 5, 6, 3] (shift 4)'],
          ['i = 5 แทรก 3', '[1, 2, 3, 4, 5, 6] (shift 3) · รวม 9 = จำนวน inversion'],
        ],
      }],
      ['steps', {
        t: 'Selection sort แบบวิชา (หา max ไปไว้ท้าย) [4, 1, 3, 5, 2]',
        i: [
          ['pos = 4', 'max = 5 ที่ index 3 สลับกับ A[4] → [4, 1, 3, 2, 5]'],
          ['pos = 3', 'max = 4 ที่ index 0 → [2, 1, 3, 4, 5]'],
          ['pos = 2', 'max = 3 อยู่ที่เดิม → [2, 1, 3, 4, 5]'],
          ['pos = 1', 'max = 2 → [1, 2, 3, 4, 5] · ทำ n − 1 รอบเสมอไม่ว่า input เป็นอย่างไร'],
        ],
      }],
      ['steps', {
        t: 'Quick sort partition (pivot = ตัวซ้ายสุด) [12, 5, 15, 18, 0, 9, 11, 52]',
        i: [
          ['p = 12', 'j เดินจากขวาหาตัว ≤ 12 · i เดินจากซ้ายหาตัว ≥ 12'],
          ['รอบ 1', 'j หยุดที่ 11, i หยุดที่ 15 → สลับ → [12, 5, 11, 18, 0, 9, 15, 52]'],
          ['รอบ 2', 'j หยุดที่ 9, i หยุดที่ 18 → สลับ → [12, 5, 11, 9, 0, 18, 15, 52]'],
          ['รอบ 3', 'j หยุดที่ 0 (index 4), i หยุดที่ 18 (index 5) → i > j เลิกวน'],
          ['วาง pivot', 'สลับ d[left] กับ d[j] → [0, 5, 11, 9, 12, 18, 15, 52] · 12 อยู่ตำแหน่งถูกต้องถาวร'],
        ],
      }],
      ['cards', [
        ['quick sort แย่สุดเมื่อไร', 'pivot = ตัวแรก แล้ว input เรียงแล้ว (หรือเรียงกลับ) → แบ่งได้ 0 กับ n − 1 ทุกครั้ง → T(n) = T(n−1) + n = Θ(n²)', 'red'],
        ['insertion sort บนข้อมูลเกือบเรียง', 'เวลา Θ(n + จำนวน inversion) · จำนวน shift = จำนวน inversion (คู่ i < j ที่ A[i] > A[j])', 'green'],
        ['stable คืออะไร', 'ค่าที่เท่ากันยังคงลำดับเดิม · insertion, merge, radix เป็น stable · selection, quick, heap, shell ไม่ stable', 'amber'],
        ['ขอบล่างของ comparison sort', 'Ω(n log n) → merge กับ heap ดีที่สุดแล้ว · radix ไม่เปรียบเทียบจึงเร็วกว่าได้', 'blue'],
        ['heap sort = selection + heap', 'build heap Θ(n) แล้ว pop n − 1 ครั้ง (สลับ A[0] กับตัวท้าย แล้ว fixDown) รวม Θ(n log n)', 'teal'],
      ]],
      ['note', 'ถ้าโจทย์บอกว่า "ข้อมูลเรียงอยู่แล้ว": insertion ดีสุด Θ(n) · quick (pivot ตัวแรก) แย่สุด Θ(n²) · selection, merge, heap ไม่สนว่า input เป็นอย่างไร'],
    ],
    tips: [
      'Θ(n log n) ทุกกรณี: merge, heap · quick แย่สุด Θ(n²) · selection Θ(n²) ทุกกรณี',
      'insertion ดีสุด Θ(n) เมื่อเรียงแล้ว · จำนวน shift = จำนวน inversion',
      'stable: insertion, merge, radix · ไม่ stable: selection, quick, heap, shell',
      'merge sort ไม่ in-place (ใช้ array เสริม Θ(n))',
      'selection sort แบบวิชาหา max แล้วสลับไปท้ายช่วง ทำ n − 1 รอบเสมอ',
    ],
  },

  {
    key: 'dnc',
    side: 'algo',
    title: 'Divide & Conquer',
    intro: 'แบ่งปัญหาเป็นปัญหาย่อยที่ไม่ซ้อนกัน แก้แบบ recursive แล้วรวมคำตอบ · เวลาได้จาก recurrence ซึ่งมักแก้ด้วย Master method',
    links: [['Binary search', '#/learn/algo/binary-search'], ['Merge sort', '#/learn/algo/merge-sort'], ['Quick sort', '#/learn/algo/quick-sort'], ['Max subarray', '#/learn/algo/max-subarray']],
    blocks: [
      ['flow', ['Divide: แบ่งเป็นปัญหาย่อย', 'Conquer: เรียกซ้ำแก้แต่ละส่วน', 'Combine: รวมคำตอบ']],
      ['table', {
        head: ['algorithm', 'แบ่ง', 'รวม', 'Recurrence', 'Θ'],
        rows: [
          ['binary search', 'ไปต่อครึ่งเดียว', '–', 'T(n/2) + 1', 'log n'],
          ['merge sort', '2 ครึ่ง', 'merge Θ(n)', '2T(n/2) + n', 'n log n'],
          ['quick sort', 'partition Θ(n)', '–', 'T(k) + T(n−k−1) + n', 'n log n เฉลี่ย / n² แย่สุด'],
          ['max subarray', '2 ครึ่ง', 'ช่วงคร่อมกลาง Θ(n)', '2T(n/2) + n', 'n log n'],
          ['aⁿ (mod m)', 'n/2', 'ยกกำลังสอง', 'T(n/2) + 1', 'log n'],
          ['closest pair', 'แบ่งตามแกน X', 'ตรวจแถบกลาง Θ(n)', '2T(n/2) + n', 'n log n (เรียงก่อน)'],
          ['คูณ matrix แบบแบ่งบล็อก', '8 บล็อก n/2', 'บวก Θ(n²)', '8T(n/2) + n²', 'n³'],
          ['Strassen', '7 การคูณ', 'บวก Θ(n²)', '7T(n/2) + n²', 'n^2.807'],
        ],
      }],
      ['code', `int bs(int x) {                  // index สุดท้ายที่ A[m] <= x (A เรียงแล้ว)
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
  long long h = pw(a, b / 2, m);  // เรียกครั้งเดียว
  h = h * h % m;
  if (b % 2 == 1) h = h * (a % m) % m;
  return h;
}`],
      ['h', 'Max subarray แบบ D&C'],
      ['steps', {
        t: 'mss(A[l..r])',
        i: [
          ['แบ่งที่ m', 'คำตอบอยู่ในซ้ายล้วน, ขวาล้วน หรือคร่อม m'],
          ['ซ้ายกับขวา', 'เรียกซ้ำ 2 ครั้ง'],
          ['คร่อมกลาง', 'max suffix ของฝั่งซ้าย (ไล่จาก m ไปทางซ้าย) + max prefix ของฝั่งขวา (ไล่จาก m+1 ไปทางขวา) ใช้ Θ(n)'],
          ['คืนค่า', 'max ของทั้งสาม → T(n) = 2T(n/2) + n = Θ(n log n)'],
        ],
      }],
      ['cards', [
        ['ช่วงคร่อมต้องติด m', 'suffix ฝั่งซ้ายต้องจบที่ m และ prefix ฝั่งขวาต้องเริ่มที่ m + 1 ห้ามเลือกช่วงตรงไหนก็ได้', 'red'],
        ['เรียกซ้ำซ้อน', '`pw(a,n/2) * pw(a,n/2)` → 2T(n/2) + 1 = Θ(n) · ต้องเก็บ `h = pw(a,n/2)` แล้ว `h*h`', 'red'],
        ['เทียบวิธีหา max subarray', 'brute Θ(n³) → prefix sum Θ(n²) → D&C Θ(n log n) → Kadane (DP) Θ(n)', 'teal'],
        ['binary search ต้องเรียงก่อน', 'ข้อมูลไม่เรียงต้อง sort Θ(n log n) ก่อน · ถ้าค้นแค่ครั้งเดียว linear search Θ(n) คุ้มกว่า', 'amber'],
        ['merge ใช้ที่เพิ่ม', 'merge sort ต้องมี array ชั่วคราว Θ(n) · quick sort แบ่งในที่ (in-place)', 'blue'],
        ['นับ inversion', 'ระหว่าง merge เมื่อหยิบตัวจากฝั่งขวาก่อน ให้บวก (mid − bi + 1) → นับได้ใน Θ(n log n)', 'purple'],
      ]],
      ['note', 'เขียน recurrence จาก code ให้ถูกก่อน: เรียกตัวเองกี่ครั้ง (a), ขนาดเล็กลงเท่าไร (b), งานนอกการเรียกซ้ำ (n^d) แล้วค่อยใช้ Master'],
    ],
    tips: [
      'merge sort, max subarray, closest pair: 2T(n/2) + n = Θ(n log n)',
      'binary search และ aⁿ แบบหารครึ่ง: T(n/2) + 1 = Θ(log n)',
      'Strassen 7T(n/2) + n² = Θ(n^2.807) · แบ่งบล็อกธรรมดา 8T(n/2) + n² = Θ(n³)',
      'ช่วงคร่อมกลางของ max subarray = max suffix ซ้าย + max prefix ขวา',
      'D&C ปัญหาย่อยไม่ซ้อนกัน ถ้าซ้อนกันให้ใช้ DP',
    ],
  },

  {
    key: 'dp',
    side: 'algo',
    title: 'Dynamic Programming',
    intro: 'DP = recursion ที่มี overlapping subproblems + optimal substructure จึงจำคำตอบย่อยไว้ไม่คำนวณซ้ำ · Part I มีเติมตาราง DP และ MCQ ถาม recurrence กับเวลา',
    links: [['Fibonacci (memo)', '#/learn/algo/fibonacci-memo'], ['Fibonacci (table)', '#/learn/algo/fibonacci-table'], ['Binomial', '#/learn/algo/binomial'], ['LCS', '#/learn/algo/lcs'], ['Knapsack', '#/learn/algo/knapsack']],
    blocks: [
      ['cards', [
        ['Overlapping subproblems', 'ปัญหาย่อยเดียวกันถูกเรียกหลายครั้ง เช่น fib(7) เรียก fib(3) ซ้ำหลายรอบ', 'blue'],
        ['Optimal substructure', 'คำตอบดีที่สุดประกอบจากคำตอบดีที่สุดของปัญหาย่อย', 'blue'],
      ]],
      ['table', {
        head: ['', 'Top-down (memoization)', 'Bottom-up (table)'],
        rows: [
          ['วิธี', 'recursion + เช็กตารางก่อนคำนวณ', 'วน loop เติมตารางจากเล็กไปใหญ่'],
          ['ลำดับการคำนวณ', 'recursion จัดให้เอง', 'ต้องออกแบบลำดับ loop เอง'],
          ['คำนวณเฉพาะช่องที่ใช้', 'ใช่', 'เติมทุกช่อง'],
          ['ลดหน่วยความจำ', 'ทำได้ยาก', 'ทำได้ (เก็บแค่แถวก่อนหน้า)'],
        ],
      }],
      ['code', `int memo[100];                       // ตั้งเป็น -1 ไว้ก่อน
int fibo_memo(int n) {
  if (n <= 1) return n;
  if (memo[n] != -1) return memo[n];   // เคยคำนวณแล้ว
  return memo[n] = fibo_memo(n-1) + fibo_memo(n-2);
}
int fibo_bottom_up(int n) {
  vector<int> F(n + 2);
  F[0] = 0; F[1] = 1;
  for (int i = 2; i <= n; i++) F[i] = F[i-1] + F[i-2];
  return F[n];
}`],
      ['table', {
        head: ['ปัญหา', 'สถานะ', 'Recurrence', 'เวลา'],
        rows: [
          ['Fibonacci', 'F(i)', 'F(i−1) + F(i−2)', 'Θ(n) (ไม่ memo Θ(φⁿ))'],
          ['Binomial C(n, k)', 'C(i, j)', 'C(i−1, j−1) + C(i−1, j)', 'Θ(nk)'],
          ['LCS', 'L(i, j) ของ X[1..i], Y[1..j]', 'ตัวอักษรเท่ากัน: L(i−1, j−1) + 1 · ไม่เท่า: max(L(i−1, j), L(i, j−1))', 'Θ(nm)'],
          ['0/1 Knapsack', 'K(i, w)', 'max(K(i−1, w), K(i−1, w − wᵢ) + vᵢ)', 'Θ(nW)'],
          ['Max subarray (Kadane)', 'S(i) = ดีสุดที่จบที่ i', 'max(A[i], S(i−1) + A[i])', 'Θ(n)'],
          ['Matrix chain', 'M(i, j)', 'min ทุก k ของ M(i, k) + M(k+1, j) + p₍ᵢ₋₁₎pₖpⱼ', 'Θ(n³)'],
          ['Bellman-Ford', 'D(a, v)', 'min(D(a−1, v), D(a−1, u) + w(u, v))', 'Θ(ne)'],
          ['Floyd-Warshall', 'D_k(i, j)', 'min(D_(k−1)(i, j), D_(k−1)(i, k) + D_(k−1)(k, j))', 'Θ(n³)'],
        ],
      }],
      ['h', 'ตัวอย่างตาราง LCS: X = ABCB (แถว), Y = BDCB (คอลัมน์)'],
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
        t: 'ออกแบบ DP 5 ขั้น',
        i: [
          ['นิยามสถานะ', 'DP[i][…] หมายถึงอะไร เขียนเป็นประโยคให้ชัด'],
          ['recurrence', 'ช่องนี้มาจากช่องไหนบ้าง'],
          ['base case', 'ช่องเล็กสุดที่รู้คำตอบทันที'],
          ['ลำดับการเติม', 'ช่องที่ต้องใช้ต้องถูกเติมก่อนเสมอ'],
          ['คำตอบและเวลา', 'คำตอบอยู่ช่องไหน · เวลา = จำนวนช่อง × งานต่อช่อง'],
        ],
      }],
      ['cards', [
        ['Knapsack Θ(nW) ไม่ใช่ polynomial', 'W เป็นค่าตัวเลข ไม่ใช่ขนาด input (pseudo-polynomial) · W ใหญ่มากก็ช้ามาก', 'amber'],
        ['memo ต้องเช็กก่อนเรียก', 'ถ้าลืม `if (memo[n] != -1) return memo[n];` จะกลับไปเป็น Θ(φⁿ) เหมือนเดิม', 'red'],
        ['เวลา = จำนวนช่อง × งานต่อช่อง', 'LCS: nm ช่อง × Θ(1) · Matrix chain: n² ช่อง × Θ(n) = Θ(n³)', 'teal'],
        ['DP ต่างจาก D&C ตรงไหน', 'D&C ปัญหาย่อยไม่ซ้อนกัน (merge sort) · DP ปัญหาย่อยซ้อนกันจึงต้องจำไว้', 'blue'],
        ['ย้อนหาคำตอบ', 'LCS: จาก DP[n][m] ถ้าตัวอักษรเท่ากันไปทแยง ไม่งั้นไปช่องที่ค่ามากกว่า · Knapsack: DP[i][w] ≠ DP[i−1][w] แปลว่าเลือกชิ้น i', 'green'],
      ]],
      ['note', 'ก่อนตอบเวลาของ DP ให้นับ (จำนวนสถานะ) × (จำนวนทางเลือกต่อสถานะ) — อย่าตอบแค่ขนาดตาราง ถ้าแต่ละช่องต้องวน loop หาค่า min/max ด้วย'],
    ],
    tips: [
      'DP ใช้ได้เมื่อมี overlapping subproblems และ optimal substructure',
      'Fib memo Θ(n), C(n, k) Θ(nk), LCS Θ(nm), knapsack Θ(nW), matrix chain Θ(n³)',
      'top-down = recursion + memo · bottom-up = เติมตารางตามลำดับที่ถูกต้อง',
      'LCS: เท่ากัน → ทแยง + 1 · ไม่เท่า → max(บน, ซ้าย)',
      'knapsack Θ(nW) เป็น pseudo-polynomial',
    ],
  },

  {
    key: 'greedy',
    side: 'algo',
    title: 'Greedy',
    intro: 'Greedy เลือกตัวที่ดีที่สุด ณ ตอนนั้นแล้วไม่ย้อนกลับ ง่ายและเร็วแต่ถูกเฉพาะบางปัญหา · ข้อสอบชอบให้เลือกเกณฑ์ที่ถูก หรือหา counterexample ของเกณฑ์ที่ผิด',
    links: [['Interval scheduling', '#/learn/algo/interval-scheduling'], ['Fractional knapsack', '#/learn/algo/fractional-knapsack'], ['Prim', '#/learn/algo/prim'], ['Kruskal', '#/learn/algo/kruskal'], ['Dijkstra', '#/learn/algo/dijkstra']],
    blocks: [
      ['cards', [
        ['Greedy คืออะไร', 'ทุกขั้นเลือกตัวที่ดูดีที่สุดตอนนั้น และไม่ย้อนกลับมาแก้ · ต้องพิสูจน์ว่าได้คำตอบดีที่สุดจริง', 'blue'],
        ['พิสูจน์ด้วย exchange argument', 'สมมติคำตอบดีที่สุดไม่ได้เลือกแบบ greedy → สลับให้เลือกแบบ greedy แล้วคำตอบไม่แย่ลง', 'blue'],
      ]],
      ['table', {
        head: ['ปัญหา', 'เลือกตาม', 'greedy ถูกไหม', 'เวลา'],
        rows: [
          ['Activity selection', 'เวลาจบเร็วสุดก่อน', 'ถูก', 'Θ(n log n)'],
          ['Fractional knapsack', 'value/weight มากสุดก่อน (ตัดแบ่งได้)', 'ถูก', 'Θ(n log n)'],
          ['0/1 knapsack', 'value/weight มากสุดก่อน', 'ผิด → ใช้ DP', '–'],
          ['ทอนเหรียญ 1, 2, 5, 10', 'เหรียญใหญ่สุดที่ยังใส่ได้', 'ถูก (สำหรับชุดนี้)', 'Θ(จำนวนชนิดเหรียญ)'],
          ['ทอนเหรียญ 1, 3, 4', 'เหรียญใหญ่สุดก่อน', 'ผิด: 6 = 4+1+1 (3 เหรียญ) แต่ 3+3 ใช้ 2 เหรียญ', '–'],
          ['Huffman coding', 'รวม 2 ตัวที่ความถี่น้อยสุด', 'ถูก', 'Θ(n log n)'],
          ['MST (Prim, Kruskal)', 'edge เบาสุดที่ไม่เกิด cycle / ข้าม cut', 'ถูก', 'Θ(e log n)'],
          ['Dijkstra', 'node ระยะน้อยสุดที่ยังไม่ fix', 'ถูกเมื่อน้ำหนัก ≥ 0', 'Θ((n + e) log n)'],
        ],
      }],
      ['steps', {
        t: 'Activity selection (interval scheduling)',
        i: [
          ['เรียงตามเวลาจบ', 'Θ(n log n)'],
          ['เลือกงานแรก', 'งานที่จบเร็วสุด'],
          ['ไล่ต่อ', 'เลือกงานถัดไปที่เริ่ม ≥ เวลาจบของงานล่าสุดที่เลือก ข้ามงานที่ชน'],
          ['จบ', 'ได้จำนวนงานมากที่สุด'],
        ],
      }],
      ['cards', [
        ['เรียงตามเวลาเริ่ม = ผิด', '[1, 10], [2, 3], [4, 5] → เลือก [1, 10] ได้ 1 งาน แต่ดีสุดคือ 2 งาน', 'red'],
        ['เรียงตามความยาวสั้นสุด = ผิด', '[1, 5], [4, 7], [6, 10] → เลือก [4, 7] (สั้นสุด) ซึ่งชนทั้งสองงาน ได้ 1 แต่ดีสุดคือ 2', 'red'],
        ['Fractional knapsack', 'ความจุ 50, ของ (w, v) = (10, 60), (20, 100), (30, 120) อัตราส่วน 6, 5, 4 → เอาสองชิ้นแรกเต็ม + 20/30 ของชิ้นสุดท้าย = 60 + 100 + 80 = 240', 'purple'],
        ['0/1 knapsack ชุดเดียวกัน', 'greedy ตามอัตราส่วนได้ 60 + 100 = 160 แต่ดีสุดคือ 100 + 120 = 220 → greedy ผิด', 'red'],
        ['Huffman', 'ใช้ min priority queue ดึง 2 ตัวน้อยสุด รวมแล้วใส่กลับ ทำ n − 1 ครั้ง · ตัวที่ความถี่มากได้ code ไม่ยาวกว่าตัวที่ความถี่น้อย', 'green'],
      ]],
      ['steps', {
        t: 'Huffman: ความถี่ A5 B9 C12 D13 E16 F45',
        i: [
          ['รวม A + B = 14', 'เหลือ C12 D13 (14) E16 F45'],
          ['รวม C + D = 25', 'เหลือ (14) E16 (25) F45'],
          ['รวม 14 + E = 30', 'เหลือ (25) (30) F45'],
          ['รวม 25 + 30 = 55', 'เหลือ F45 (55)'],
          ['รวม 45 + 55 = 100', 'ได้ root · ความยาว code: F = 1, C/D/E = 3, A/B = 4 · รวม 45·1 + 41·3 + 14·4 = 224 บิต'],
        ],
      }],
      ['note', 'greedy ต้องมีเหตุผลรองรับ — activity selection ต้องเรียงตามเวลาจบ ส่วนเวลาเริ่มหรือความยาวมี counterexample'],
    ],
    tips: [
      'activity selection: เรียงตามเวลาจบ เลือกงานที่ไม่ชน Θ(n log n)',
      'fractional knapsack ใช้ greedy ตาม value/weight ได้ · 0/1 knapsack ต้องใช้ DP',
      'ทอนเหรียญด้วย greedy ไม่ได้ถูกทุกชุดเหรียญ ({1, 3, 4} กับ 6 คือ counterexample)',
      'Prim, Kruskal, Dijkstra, Huffman ล้วนเป็น greedy',
      'จะหักล้าง greedy ให้หา counterexample เล็ก ๆ 2–3 ชิ้น',
    ],
  },

  {
    key: 'graph',
    side: 'algo',
    title: 'Graph, BFS & DFS',
    intro: 'graph เก็บได้ด้วย adjacency matrix หรือ adjacency list ซึ่งทำให้เวลาของ BFS/DFS ต่างกัน · ข้อสอบชอบให้หาลำดับการเยี่ยม BFS/DFS, topological order และเวลาของแต่ละแบบ',
    links: [['BFS', '#/learn/algo/bfs'], ['DFS', '#/learn/algo/dfs'], ['Topological sort', '#/learn/algo/topological-sort'], ['Connected components', '#/learn/algo/connected-components'], ['Tree traversal', '#/learn/algo/tree-traversal']],
    blocks: [
      ['table', {
        head: ['', 'Adjacency matrix', 'Adjacency list'],
        rows: [
          ['หน่วยความจำ', 'Θ(n²)', 'Θ(n + e)'],
          ['มี edge (u, v) ไหม', 'Θ(1)', 'Θ(deg u)'],
          ['วนเพื่อนบ้านของ u', 'Θ(n)', 'Θ(deg u)'],
          ['BFS / DFS ทั้ง graph', 'Θ(n²)', 'Θ(n + e)'],
          ['เหมาะกับ', 'graph หนาแน่น (e ใกล้ n²)', 'graph เบาบาง'],
        ],
      }],
      ['steps', {
        t: 'BFS (ใช้ queue)',
        i: [
          ['เริ่ม', 'dist[s] = 0, push s'],
          ['pop u', 'ดูเพื่อนบ้าน v ทุกตัวของ u'],
          ['ถ้า v ยังไม่เคยเจอ', 'dist[v] = dist[u] + 1, par[v] = u แล้ว push v'],
          ['วนจน queue ว่าง', 'dist = จำนวน edge น้อยสุดจาก s (graph ไม่มีน้ำหนัก)'],
        ],
      }],
      ['p', 'ตัวอย่าง: edge A–B, A–C, B–D, C–D, D–E (ดูเพื่อนบ้านตามตัวอักษร) · <b>BFS จาก A</b>: A, B, C, D, E (dist A0 B1 C1 D2 E3) · <b>DFS จาก A</b> แบบ recursive: A, B, D, C, E'],
      ['table', {
        head: ['งาน', 'วิธี', 'เวลา (adjacency list)'],
        rows: [
          ['ทางสั้นสุด graph ไม่มีน้ำหนัก', 'BFS', 'Θ(n + e)'],
          ['นับ connected component', 'DFS/BFS จากทุก node ที่ยังไม่ visit · นับจำนวนครั้งที่เริ่มใหม่', 'Θ(n + e)'],
          ['หา cycle (ไม่มีทิศ)', 'DFS เจอ node ที่ visit แล้วซึ่งไม่ใช่พ่อของตัวเอง', 'Θ(n + e)'],
          ['หา cycle (มีทิศ)', 'DFS 3 สี: เจอ node ที่กำลังอยู่ในเส้นทาง (สีเทา) = back edge', 'Θ(n + e)'],
          ['Topological sort', 'Kahn (in-degree 0 เข้า queue) หรือเรียงตามเวลาจบของ DFS กลับด้าน', 'Θ(n + e)'],
        ],
      }],
      ['steps', {
        t: 'Topological sort แบบ Kahn',
        i: [
          ['นับ in-degree', 'ของทุก node'],
          ['เตรียม queue', 'ใส่ทุก node ที่ in-degree = 0'],
          ['pop u ใส่ผลลัพธ์', 'ลด in-degree ของทุก v ที่มี u → v ตัวไหนเหลือ 0 ก็ push'],
          ['ตรวจผล', 'ได้ไม่ครบ n node แปลว่า graph มี cycle (ไม่ใช่ DAG)'],
        ],
      }],
      ['cards', [
        ['mark ตอน push ไม่ใช่ตอน pop', 'BFS ต้องตั้ง dist/visited ตอนใส่ queue ไม่งั้น node เดียวกันเข้า queue ซ้ำได้หลายครั้ง', 'red'],
        ['BFS หาทางสั้นสุดได้เฉพาะไม่มีน้ำหนัก', 'ถ้ามีน้ำหนักต่างกันต้องใช้ Dijkstra หรือ Bellman-Ford', 'red'],
        ['topological order ไม่ unique', 'DAG หนึ่ง graph มีได้หลายลำดับ · ลำดับใช้ได้เมื่อทุก edge u → v มี u มาก่อน v', 'amber'],
        ['matrix ทำให้ BFS ช้าลง', 'ต้องสแกนทั้งแถว n ช่องเพื่อหาเพื่อนบ้าน → Θ(n²) แม้ e จะน้อย', 'amber'],
        ['ข้อเท็จจริงที่ใช้บ่อย', 'ผลรวม degree = 2e · e ≤ n(n−1)/2 (ไม่มีทิศ) หรือ n(n−1) (มีทิศ) · tree มี n − 1 edge · DAG มี topological order เสมอ', 'teal'],
      ]],
      ['note', 'เวลาของ BFS/DFS ขึ้นกับวิธีเก็บ graph: adjacency list Θ(n + e), adjacency matrix Θ(n²) — ตัวเลือก MCQ มักใส่ทั้งสองแบบมาให้สับสน'],
    ],
    tips: [
      'BFS/DFS: list Θ(n + e), matrix Θ(n²)',
      'BFS ใช้ queue ให้ระยะสั้นสุดแบบนับ edge · DFS ใช้ stack/recursion',
      'topological sort มีได้เฉพาะ DAG และมีได้หลายคำตอบ',
      'Kahn: in-degree 0 เข้า queue · ได้ไม่ครบ n แปลว่ามี cycle',
      'graph มีทิศหา cycle ด้วย DFS 3 สี · ไม่มีทิศดู node ที่ visit แล้วซึ่งไม่ใช่พ่อ',
    ],
  },

  {
    key: 'mst',
    side: 'algo',
    title: 'Minimum Spanning Tree',
    intro: 'MST คือ spanning tree ที่ผลรวมน้ำหนักน้อยสุดใน graph ไม่มีทิศที่เชื่อมกัน · Prim ขยายต้นไม้ทีละ node ส่วน Kruskal เลือก edge เบาสุดที่ไม่ทำให้เกิด cycle',
    links: [['Prim', '#/learn/algo/prim'], ['Kruskal', '#/learn/algo/kruskal']],
    blocks: [
      ['cards', [
        ['Spanning tree', 'subgraph ที่เชื่อมทุก node และเป็น tree: มี n − 1 edge ไม่มี cycle', 'blue'],
        ['MST', 'spanning tree ที่ผลรวมน้ำหนัก edge น้อยสุด · ใช้กับ graph ไม่มีทิศที่เชื่อมกัน', 'blue'],
        ['Cut property', 'edge ที่เบาที่สุดซึ่งข้าม cut ใด ๆ อยู่ใน MST เสมอ (ถ้าน้ำหนักไม่ซ้ำ) → เหตุผลที่ Prim และ Kruskal ถูก', 'green'],
      ]],
      ['table', {
        head: ['', 'Prim', 'Kruskal'],
        rows: [
          ['แนวคิด', 'ขยายต้นไม้จาก node เริ่ม เลือก edge เบาสุดที่ออกจากต้นไม้', 'เรียง edge จากเบาไปหนัก เพิ่มถ้าไม่ทำให้เกิด cycle'],
          ['โครงสร้างช่วย', 'priority queue (หรือ array)', 'disjoint set (findSet / unionSet)'],
          ['เวลา', 'Θ(e log n) ด้วย heap · Θ(n²) ด้วย array', 'Θ(e log e) = Θ(e log n) (sort เป็นส่วนหลัก)'],
          ['ระหว่างทำงาน', 'เป็นต้นไม้ต้นเดียวเสมอ', 'เป็นป่าหลายต้นค่อย ๆ รวมกัน'],
          ['เหมาะกับ', 'graph หนาแน่น (แบบ n²)', 'graph เบาบาง'],
        ],
      }],
      ['p', 'ตัวอย่าง: edge AB = 1, BC = 2, AC = 3, CD = 4, BD = 5'],
      ['steps', {
        t: 'Kruskal',
        i: [
          ['AB = 1', 'A กับ B อยู่คนละ set → เลือก แล้ว union'],
          ['BC = 2', 'C อยู่คนละ set → เลือก'],
          ['AC = 3', 'A กับ C อยู่ set เดียวกันแล้ว (จะเกิด cycle) → ข้าม'],
          ['CD = 4', 'เลือก → ครบ n − 1 = 3 edge หยุด · น้ำหนักรวม 7'],
        ],
      }],
      ['steps', {
        t: 'Prim เริ่มที่ A',
        i: [
          ['ต้นไม้ {A}', 'edge ที่ออก: AB 1, AC 3 → เลือก AB'],
          ['ต้นไม้ {A, B}', 'ออก: AC 3, BC 2, BD 5 → เลือก BC'],
          ['ต้นไม้ {A, B, C}', 'ออก: CD 4, BD 5 (AC อยู่ข้างในแล้ว) → เลือก CD'],
          ['ครบ', 'น้ำหนักรวม 7 เท่ากับ Kruskal'],
        ],
      }],
      ['code', `int p[N];                                   // เริ่มต้น p[i] = i
int findSet(int x) {
  if (p[x] == x) return x;
  return p[x] = findSet(p[x]);              // path compression
}
void unionSet(int a, int b) { p[findSet(a)] = findSet(b); }

sort(E.begin(), E.end());                   // E เก็บ (w, u, v) เรียงตาม w
for (auto [w, u, v] : E)
  if (findSet(u) != findSet(v)) { unionSet(u, v); total += w; }`],
      ['cards', [
        ['MST ไม่ใช่ shortest path tree', 'MST ทำให้ผลรวมทุก edge น้อยสุด ไม่ได้รับประกันว่าทางจาก s ไป v ในต้นไม้จะสั้นสุด', 'red'],
        ['น้ำหนักลบได้', 'Prim/Kruskal ใช้กับ edge ลบได้ (ต่างจาก Dijkstra) · บวกค่าคงที่ให้ทุก edge แล้ว MST ไม่เปลี่ยน', 'green'],
        ['MST มีต้นเดียวเมื่อไร', 'ถ้าน้ำหนักทุก edge ต่างกัน MST มีต้นเดียว · ถ้ามีน้ำหนักซ้ำอาจมีหลายต้นแต่ผลรวมเท่ากัน', 'amber'],
        ['Cycle property', 'edge ที่หนักที่สุดแต่เพียงผู้เดียวใน cycle ใด ๆ ไม่อยู่ใน MST', 'teal'],
        ['Kruskal หยุดเมื่อไร', 'ได้ n − 1 edge หรือไล่ครบทุก edge (ถ้า graph ไม่เชื่อมจะได้ minimum spanning forest)', 'blue'],
      ]],
      ['note', 'Kruskal เช็ก cycle ด้วย findSet(u) == findSet(v) ไม่ใช่ดูว่า u หรือ v เคยถูกเลือกแล้ว — ทั้งสองอาจอยู่ในต้นไม้แล้วแต่คนละต้น ซึ่งยังเลือก edge นั้นได้'],
    ],
    tips: [
      'MST มี n − 1 edge · ใช้กับ graph ไม่มีทิศ · edge ลบใช้ได้',
      'Prim Θ(e log n) ด้วย heap หรือ Θ(n²) ด้วย array · Kruskal Θ(e log e)',
      'Kruskal ใช้ disjoint set ตรวจ cycle · Prim ใช้ priority queue',
      'น้ำหนักต่างกันทั้งหมด → MST มีต้นเดียว',
      'MST ไม่ได้ให้ทางสั้นสุดระหว่างคู่ node',
    ],
  },

  {
    key: 'sp',
    side: 'algo',
    title: 'Shortest Path',
    intro: 'เลือก algorithm ตามชนิด graph: ไม่มีน้ำหนักใช้ BFS, น้ำหนักไม่ลบใช้ Dijkstra, มี edge ลบใช้ Bellman-Ford, ทุกคู่ใช้ Floyd-Warshall · Part I มีเติมตาราง Bellman-Ford D(a, v)',
    links: [['Dijkstra', '#/learn/algo/dijkstra'], ['Bellman-Ford', '#/learn/algo/bellman-ford'], ['Floyd-Warshall', '#/learn/algo/floyd-warshall'], ['BFS', '#/learn/algo/bfs']],
    blocks: [
      ['table', {
        head: ['algorithm', 'ปัญหา', 'edge ลบ', 'เวลา'],
        rows: [
          ['BFS', 'จุดเริ่มเดียว ไม่มีน้ำหนัก', '–', 'Θ(n + e)'],
          ['Dijkstra', 'จุดเริ่มเดียว', 'ไม่ได้', 'Θ((n + e) log n) ด้วย heap · Θ(n²) ด้วย array'],
          ['Bellman-Ford', 'จุดเริ่มเดียว', 'ได้ และตรวจ negative cycle ได้', 'Θ(ne)'],
          ['Floyd-Warshall', 'ทุกคู่', 'ได้ (ห้ามมี negative cycle)', 'Θ(n³)'],
        ],
      }],
      ['steps', {
        t: 'Dijkstra',
        i: [
          ['ตั้งค่า', 'dist[s] = 0 ที่เหลือ ∞ · push (0, s) ลง min-heap'],
          ['pop (d, u) ที่น้อยสุด', 'ถ้า u ถูก fix แล้วให้ข้าม · ไม่งั้น fix u'],
          ['relax', 'ทุก u → v: ถ้า dist[u] + w < dist[v] ให้อัปเดตแล้ว push'],
          ['จบเมื่อ heap ว่าง', 'node ที่ fix แล้วระยะไม่เปลี่ยนอีก (เมื่อไม่มี edge ลบ)'],
        ],
      }],
      ['h', 'Bellman-Ford = DP เติมตาราง (ออก Part I)'],
      ['p', '<b>D(a, v)</b> = ระยะสั้นสุดจาก s ไป v โดยใช้ไม่เกิน a edge · D(0, s) = 0 และ D(0, v อื่น) = ∞ · <b>D(a, v) = min( D(a−1, v), min ทุก u → v ของ D(a−1, u) + w(u, v) )</b> · คำตอบอยู่ที่แถว a = n − 1'],
      ['p', 'ตัวอย่าง (n = 5): s→A 1, s→B 6, s→C 10, A→B 2, B→C 1, C→D 2'],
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
      ['code', `// Floyd-Warshall: D[i][j] เริ่มที่ w(i,j), D[i][i] = 0, ไม่มี edge = INF
for (int k = 0; k < n; k++)          // k = node กลางที่อนุญาตให้ผ่าน ต้องอยู่นอกสุด
  for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
      if (D[i][k] + D[k][j] < D[i][j])
        D[i][j] = D[i][k] + D[k][j];`],
      ['cards', [
        ['ใช้ค่าจากแถวก่อนหน้าเท่านั้น', 'ทุกช่องของแถว a คำนวณจากแถว a − 1 ห้ามใช้ค่าที่เพิ่งอัปเดตในแถวเดียวกัน ไม่งั้นแถวจะไม่ตรงนิยาม "ไม่เกิน a edge"', 'red'],
        ['Dijkstra พังเมื่อมี edge ลบ', 's→A 2, s→B 5, B→A −4, A→C 1: Dijkstra fix A = 2 และ C = 3 ก่อนจะ pop B · ทางจริง s→B→A→C = 2 จึงได้ C ผิด', 'red'],
        ['ตรวจ negative cycle', 'Bellman-Ford: ถ้าทำแถว a = n แล้วยังมีค่าลดลงจากแถว n − 1 แสดงว่ามี negative cycle ที่ไปถึงได้ · Floyd: มี D[i][i] < 0', 'amber'],
        ['Floyd: loop k อยู่นอกสุด', 'D_k(i, j) ต้องใช้ D_(k−1) ครบทุกคู่ก่อน ถ้าเอา k ไว้ในสุดผลลัพธ์ผิด', 'amber'],
        ['graph ไม่มีทิศกับ edge ลบ', 'edge ลบเส้นเดียวใน graph ไม่มีทิศ = negative cycle (เดินไปกลับได้) จึงไม่มีทางสั้นสุด', 'blue'],
        ['ทุก edge หนักเท่ากัน', 'ใช้ BFS Θ(n + e) ได้เลย เร็วกว่า Dijkstra', 'teal'],
      ]],
      ['note', 'เติมตาราง Bellman-Ford ทีละแถว: ช่อง (a, v) = min( ค่าแถวบนในคอลัมน์เดียวกัน, ค่าแถวบนของ u + w(u, v) สำหรับทุก u ที่มี edge เข้า v )'],
    ],
    tips: [
      'BFS Θ(n + e) · Dijkstra Θ((n + e) log n) · Bellman-Ford Θ(ne) · Floyd Θ(n³)',
      'Dijkstra ห้ามมี edge ลบ · Bellman-Ford กับ Floyd รับ edge ลบได้แต่ห้ามมี negative cycle',
      'D(a, v) = ระยะสั้นสุดที่ใช้ไม่เกิน a edge · คำตอบอยู่แถว n − 1',
      'แถว n ยังลดลงได้ → มี negative cycle',
      'Floyd: loop k (node กลาง) อยู่นอกสุดเสมอ',
    ],
  },
];
