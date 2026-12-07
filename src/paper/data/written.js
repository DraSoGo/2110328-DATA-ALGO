// Part I (written) drill content — generated; RECTREE counts and AVLQ answers verified by enumeration/simulation in node.
// Tree format: {v:'label', c:[...children]}; leaf has c:[]; in binary trees (AVLQ) c = [left, right] with null for a missing child.
export const THETA = [
  {
    "id": "t01",
    "source": "2023",
    "code": "int method1(int n) {\n  int s = 0;\n  for (int i = 1; i <= n; i++) s++;\n  for (int i = n; i >= 1; i--) s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n)",
      "Θ(n log n)",
      "Θ(1)",
      "Θ(n^2)",
      "Θ(log n)"
    ],
    "why": "loop สองชุดเขียนต่อกัน (ไม่ซ้อนกัน) ชุดแรกทำ n รอบ ชุดที่สองทำ n รอบ → รวม n + n = 2n ซึ่งตัดค่าคงที่ออกได้เป็น Θ(n) (loop ต่อกันใช้การบวก ไม่ใช่การคูณ)"
  },
  {
    "id": "t02",
    "source": "2023",
    "code": "int method2(vector<int> &a) {\n  int s = 0;\n  for (int i = 0; i < a.size(); i++)\n    for (int j = i; j >= 0; j--)\n      s = a[i] - a[j];\n  return s;\n}",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(2^n)",
      "Θ(n)",
      "Θ(n^2)",
      "Θ(n log n)",
      "Θ(n^3)"
    ],
    "why": "รอบที่ i ของ loop นอก loop ใน j วิ่งจาก i ลงไปถึง 0 คือ i+1 ครั้ง → รวม 1 + 2 + ... + n = n(n+1)/2 = Θ(n^2) (loop ในขึ้นกับ i แต่ผลรวมยังเป็นกำลังสอง)"
  },
  {
    "id": "t03",
    "source": "2023",
    "code": "int method3(int n) {\n  if (n > 0) {\n    method3(n - 3);\n    method3(n - 3);\n  }\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(2^(n/3))",
    "choices": [
      "Θ(2^n)",
      "Θ(2^(n/3))",
      "Θ(n)",
      "Θ(3^n)",
      "Θ(n^2)"
    ],
    "why": "T(n) = 2T(n−3) + 1 → n ลดลงทีละ 3 จึงลึกประมาณ n/3 ชั้น และจำนวน call เพิ่มเป็น 2 เท่าทุกชั้น → รวมประมาณ 2^(n/3) call จึงเป็น Θ(2^(n/3)) — ไม่ใช่ Θ(2^n) เพราะ 2^(n/3) = (2^(1/3))^n ฐานของเลขชี้กำลังต่างกันถือเป็นคนละ class"
  },
  {
    "id": "t04",
    "source": "2023",
    "code": "int method4(int n) {\n  int s = 0;\n  for (int i = 1; i <= n; i++)\n    for (int j = 1; j <= n; j++)\n      if (i == j)\n        for (int k = 0; k < n; k++)\n          s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(n)",
      "Θ(n log n)",
      "Θ(n^3)",
      "Θ(n^2)",
      "Θ(n^2 log n)"
    ],
    "why": "เงื่อนไข if ถูกตรวจ n×n = n^2 ครั้ง แต่ loop k ทำงานเฉพาะเมื่อ i == j ซึ่งเกิดแค่ n ครั้ง ครั้งละ n รอบ → n^2 + n·n = 2n^2 = Θ(n^2) ไม่ใช่ Θ(n^3)"
  },
  {
    "id": "t05",
    "source": "2023",
    "code": "int method5(int n, int x) {  // 0 <= x < n\n  int sum = 0;\n  for (int i = 0; i < n; i++) {\n    sum = sum + i;\n    int f = 0;\n    while (f < n) { sum += f++; }\n    if (i == x) return sum;\n  }\n}",
    "ask": "ให้ n และ x คือ parameter (0 ≤ x < n)",
    "answer": "Θ(n(x+1))",
    "choices": [
      "Θ(n(x+1))",
      "Θ(x)",
      "Θ(n^2)",
      "Θ(n + x)",
      "Θ(n)"
    ],
    "why": "loop นอก return ทันทีเมื่อ i == x จึงทำงาน x+1 รอบ ในแต่ละรอบ while ทำ n ครั้ง (f เริ่มจาก 0 ใหม่ทุกรอบ) → n(x+1) = Θ(n(x+1)) (เขียน Θ(nx) ได้เมื่อ x ≥ 1) เช่น x = 0 ได้ Θ(n) และ x = n−1 ได้ Θ(n^2)"
  },
  {
    "id": "t06",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 0; i < n; i++)\n    for (int j = 0; j < n; j++)\n      s += i * j;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(n^3)",
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(n)",
      "Θ(n^2)"
    ],
    "why": "loop ซ้อนสองชั้นที่แต่ละชั้นทำ n รอบโดยไม่ขึ้นต่อกัน → n × n = Θ(n^2)"
  },
  {
    "id": "t07",
    "source": "new",
    "code": "int f(int n) {\n  int c = 0;\n  for (int i = 1; i < n; i *= 2)\n    c++;\n  return c;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(log n)",
    "choices": [
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(√n)",
      "Θ(1)",
      "Θ(n)"
    ],
    "why": "i มีค่า 1, 2, 4, 8, ... เพิ่มเป็นสองเท่าทุกรอบ loop หยุดเมื่อ 2^k ≥ n คือ k ≈ log₂ n รอบ → Θ(log n)"
  },
  {
    "id": "t08",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 0; i < n; i++)\n    for (int j = 1; j < n; j *= 2)\n      s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n log n)",
    "choices": [
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(log^2 n)",
      "Θ(n)",
      "Θ(n^2)"
    ],
    "why": "loop ในเป็น loop คูณ 2 ทำ ≈ log₂ n รอบ และไม่ขึ้นกับ i loop นอกทำ n รอบ → n · log n = Θ(n log n)"
  },
  {
    "id": "t09",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 1; i < n; i *= 2)\n    for (int j = 0; j < i; j++)\n      s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(log^2 n)",
      "Θ(log n)",
      "Θ(n^2)",
      "Θ(n log n)",
      "Θ(n)"
    ],
    "why": "loop นอกให้ i = 1, 2, 4, ..., 2^k (< n) และ loop ในทำ i รอบ → รวม 1 + 2 + 4 + ... + 2^k = 2^(k+1) − 1 < 2n → Θ(n) (อนุกรมเรขาคณิต ผลรวมถูกครอบด้วยพจน์สุดท้าย) ไม่ใช่ n log n เพราะ loop ในไม่ได้ทำ n รอบทุกครั้ง"
  },
  {
    "id": "t10",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = n; i > 0; i /= 2)\n    for (int j = 0; j < n; j++)\n      s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n log n)",
    "choices": [
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(n^2)",
      "Θ(n)",
      "Θ(√n)"
    ],
    "why": "loop นอกหาร 2 ทุกรอบ (n, n/2, n/4, ..., 1) จึงทำ ≈ log₂ n + 1 รอบ แต่ loop ในวิ่งถึง n เสมอ (ไม่ใช่ถึง i) → n · log n = Θ(n log n)"
  },
  {
    "id": "t11",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = n; i > 0; i /= 2)\n    for (int j = 0; j < i; j++)\n      s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n log n)",
      "Θ(n)",
      "Θ(log^2 n)",
      "Θ(n^2)",
      "Θ(log n)"
    ],
    "why": "loop ในทำ i รอบ โดย i = n, n/2, n/4, ..., 1 → รวม n + n/2 + n/4 + ... < 2n → Θ(n) (ต่างจากกรณีที่ loop ในวิ่งถึง n ทุกครั้งซึ่งจะได้ n log n)"
  },
  {
    "id": "t12",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 1; i <= n; i++)\n    for (int j = i; j <= n; j *= 2)\n      s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n log n)",
      "Θ(n)",
      "Θ(log^2 n)",
      "Θ(log n)",
      "Θ(n^2)"
    ],
    "why": "สำหรับ i หนึ่งค่า loop ใน j = i, 2i, 4i, ... ≤ n ทำ ⌊log₂(n/i)⌋ + 1 รอบ → รวม Σ log₂(n/i) + n = n log n − log(n!) + n ≈ n log₂ e + n = Θ(n) เพราะ log(n!) ≈ n log n − n log e (Stirling) — ครึ่งหนึ่งของ i (i > n/2) ทำแค่รอบเดียว ส่วนที่ทำหลายรอบมีน้อย"
  },
  {
    "id": "t13",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 0; i < n; i++)\n    for (int j = 0; j < i; j++)\n      for (int k = 0; k < j; k++)\n        s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n^3)",
    "choices": [
      "Θ(n^2)",
      "Θ(n^4)",
      "Θ(n log n)",
      "Θ(n^3)",
      "Θ(n^2 log n)"
    ],
    "why": "นับจำนวนคู่ k < j < i < n ได้ C(n,3) = n(n−1)(n−2)/6 → Θ(n^3) (ค่าคงที่ 1/6 ไม่มีผลต่อ Θ)"
  },
  {
    "id": "t14",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 0; i < n * n; i += n)\n    s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(1)",
      "Θ(n)",
      "Θ(√n)",
      "Θ(n^2)",
      "Θ(log n)"
    ],
    "why": "i วิ่งจาก 0 ถึง n^2 แต่เพิ่มทีละ n → จำนวนรอบ = n^2 / n = n → Θ(n) (ต้องดูทั้งขอบเขตและขนาดก้าว ไม่ใช่ดูแค่ n*n)"
  },
  {
    "id": "t15",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 0; i * i < n; i++)\n    s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(√n)",
    "choices": [
      "Θ(log log n)",
      "Θ(√n)",
      "Θ(n)",
      "Θ(n^2)",
      "Θ(log n)"
    ],
    "why": "loop หยุดเมื่อ i^2 ≥ n คือ i ≈ √n → ทำ √n รอบ → Θ(√n)"
  },
  {
    "id": "t16",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 0; i < n; i++) {\n    if (i == 100) break;\n    for (int j = 0; j < n; j++) s++;\n  }\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(1)",
      "Θ(n)",
      "Θ(n^2)"
    ],
    "why": "loop นอก break เมื่อ i == 100 จึงทำไม่เกิน 100 รอบ (ค่าคงที่) แต่ละรอบ loop ในทำ n รอบ → สำหรับ n ที่ใหญ่ ได้ 100n = Θ(n) ไม่ใช่ Θ(n^2)"
  },
  {
    "id": "t17",
    "source": "new",
    "code": "int f(vector<int> &a) {\n  int n = a.size();\n  for (int i = 0; i < n; i++)\n    for (int j = 0; j < n; j++)\n      if (j == 5) return i + j;\n  return -1;\n}",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(1)",
    "choices": [
      "Θ(n^2)",
      "Θ(1)",
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(n)"
    ],
    "why": "ถ้า n > 5 function return ตั้งแต่รอบแรกของ loop นอก (i = 0) เมื่อ j = 5 คือทำแค่ 6 รอบ ถ้า n ≤ 5 ก็ทำไม่เกิน 25 รอบ → จำนวนงานถูกจำกัดด้วยค่าคงที่ → Θ(1)"
  },
  {
    "id": "t18",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 0; i < n; i++) {\n    for (int j = 0; j < i; j++) s++;\n    if (i * i >= n) return s;\n  }\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n)",
      "Θ(n^2)",
      "Θ(n√n)",
      "Θ(√n)",
      "Θ(log n)"
    ],
    "why": "loop นอก return เมื่อ i^2 ≥ n คือทำถึง i ≈ √n เท่านั้น loop ในทำ i รอบ → 0 + 1 + ... + √n ≈ (√n)^2 / 2 = n/2 → Θ(n)"
  },
  {
    "id": "t19",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 1; i < n; i *= 2)\n    for (int j = 1; j < n; j *= 2)\n      s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(log^2 n)",
    "choices": [
      "Θ(log log n)",
      "Θ(log n)",
      "Θ(log^2 n)",
      "Θ(n log n)",
      "Θ(n)"
    ],
    "why": "ทั้งสอง loop เป็น loop คูณ 2 ทำชั้นละ ≈ log₂ n รอบ และไม่ขึ้นต่อกัน → log n × log n = Θ(log^2 n)"
  },
  {
    "id": "t20",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 1; i <= n; i++)\n    for (int j = 0; j < n; j += i)\n      s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n log n)",
    "choices": [
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(n^2)",
      "Θ(n√n)",
      "Θ(n)"
    ],
    "why": "loop ในเพิ่มทีละ i จึงทำ ⌈n/i⌉ รอบ → รวม n/1 + n/2 + n/3 + ... + n/n = n(1 + 1/2 + ... + 1/n) = n·H(n) และ H(n) ≈ ln n (harmonic series) → Θ(n log n)"
  },
  {
    "id": "t21",
    "source": "new",
    "code": "int f(long long n) {\n  int s = 0;\n  for (long long i = 2; i < n; i = i * i)\n    s++;\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(log log n)",
    "choices": [
      "Θ(1)",
      "Θ(log n)",
      "Θ(log log n)",
      "Θ(log^2 n)",
      "Θ(√n)"
    ],
    "why": "i = 2, 4, 16, 256, ... คือ i = 2^(2^k) (ยกกำลังสองทุกรอบ) loop หยุดเมื่อ 2^(2^k) ≥ n → 2^k ≥ log₂ n → k ≥ log₂ log₂ n → Θ(log log n)"
  },
  {
    "id": "t22",
    "source": "new",
    "code": "int f(int n) {\n  if (n <= 1) return 1;\n  int s = 0;\n  for (int i = 0; i < n; i++) s++;\n  return f(n / 2) + f(n / 2) + s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n log n)",
    "choices": [
      "Θ(log n)",
      "Θ(n)",
      "Θ(n log n)",
      "Θ(n^2)",
      "Θ(2^n)"
    ],
    "why": "T(n) = 2T(n/2) + n (แบบเดียวกับ merge sort) recursion tree มี log₂ n ชั้น แต่ละชั้นรวมงาน n → Θ(n log n) (master: a = 2, b = 2, n^(log_b a) = n เท่ากับ f(n) = n)"
  },
  {
    "id": "t23",
    "source": "new",
    "code": "int f(int n) {\n  if (n <= 1) return 1;\n  return f(n / 2) + f(n / 2);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n)",
      "Θ(n^2)",
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(2^n)"
    ],
    "why": "T(n) = 2T(n/2) + 1 ชั้นที่ k มี 2^k call ลึก log₂ n ชั้น → จำนวน call รวม 1 + 2 + 4 + ... + n ≈ 2n → Θ(n) (แม้จะเรียกตัวเองสองครั้ง แต่ขนาดลดลงครึ่งหนึ่ง จึงไม่ใช่ 2^n)"
  },
  {
    "id": "t24",
    "source": "new",
    "code": "int f(int n) {\n  if (n <= 1) return 0;\n  return 1 + f(n / 2);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(log n)",
    "choices": [
      "Θ(√n)",
      "Θ(log n)",
      "Θ(1)",
      "Θ(n log n)",
      "Θ(n)"
    ],
    "why": "T(n) = T(n/2) + 1 เรียกต่อแค่ครั้งเดียวและ n ลดลงครึ่งหนึ่งทุกครั้ง (แบบ binary search) → ลึก log₂ n ชั้น ชั้นละ Θ(1) → Θ(log n)"
  },
  {
    "id": "t25",
    "source": "new",
    "code": "int f(int n) {\n  if (n <= 1) return 1;\n  int s = 0;\n  for (int i = 0; i < n; i++) s += i;\n  return s + f(n / 2);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(log^2 n)",
      "Θ(n log n)",
      "Θ(n^2)",
      "Θ(log n)",
      "Θ(n)"
    ],
    "why": "T(n) = T(n/2) + n → n + n/2 + n/4 + ... < 2n → Θ(n) (งานในชั้นแรกครอบงำทั้งหมด)"
  },
  {
    "id": "t26",
    "source": "new",
    "code": "int f(int n) {\n  if (n <= 1) return 1;\n  int s = 0;\n  for (int i = 0; i < n; i++) s++;\n  return f(n/2) + f(n/2) + f(n/2) + f(n/2) + s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(4^n)",
      "Θ(n log n)",
      "Θ(n^2)",
      "Θ(n)",
      "Θ(n^4)"
    ],
    "why": "T(n) = 4T(n/2) + n ชั้นที่ k มี 4^k call แต่ละ call ทำงาน n/2^k → งานชั้นที่ k = 2^k·n เพิ่มขึ้นเรื่อยๆ ชั้นล่างสุด (k = log₂ n) มี 4^(log₂ n) = n^2 ใบ → Θ(n^2) (master: n^(log₂ 4) = n^2 โตกว่า f(n) = n)"
  },
  {
    "id": "t27",
    "source": "new",
    "code": "int f(int n) {\n  if (n <= 1) return 1;\n  return f(n / 2) + f(n / 2) + f(n / 2);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n^(log₂ 3))",
    "choices": [
      "Θ(n)",
      "Θ(3^n)",
      "Θ(n log n)",
      "Θ(n^3)",
      "Θ(n^(log₂ 3))"
    ],
    "why": "T(n) = 3T(n/2) + 1 ลึก log₂ n ชั้น จำนวนใบ = 3^(log₂ n) = n^(log₂ 3) ≈ n^1.585 และงานส่วนใหญ่อยู่ที่ใบ → Θ(n^(log₂ 3)) (แบบเดียวกับ Karatsuba)"
  },
  {
    "id": "t28",
    "source": "new",
    "code": "int f(int n) {\n  if (n <= 1) return 1;\n  return f(n / 4) + f(n / 4);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(√n)",
    "choices": [
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(√n)",
      "Θ(n^2)",
      "Θ(n)"
    ],
    "why": "T(n) = 2T(n/4) + 1 ลึก log₄ n ชั้น จำนวนใบ = 2^(log₄ n) = n^(log₄ 2) = n^(1/2) → Θ(√n)"
  },
  {
    "id": "t29",
    "source": "new",
    "code": "int f(int n) {\n  if (n <= 1) return 1;\n  int s = 0;\n  for (int i = 0; i < n; i++)\n    for (int j = 0; j < n; j++) s++;\n  return f(n / 2) + f(n / 2) + s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(n^3)",
      "Θ(n)",
      "Θ(n^2)",
      "Θ(n^2 log n)",
      "Θ(n log n)"
    ],
    "why": "T(n) = 2T(n/2) + n^2 งานชั้นที่ k = 2^k·(n/2^k)^2 = n^2/2^k ลดลงครึ่งหนึ่งทุกชั้น → n^2(1 + 1/2 + 1/4 + ...) < 2n^2 → Θ(n^2) (งานที่ราก ครอบงำ)"
  },
  {
    "id": "t30",
    "source": "new",
    "code": "int f(int n) {\n  if (n == 0) return 0;\n  return n + f(n - 1);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n)",
      "Θ(n^2)",
      "Θ(log n)",
      "Θ(1)",
      "Θ(2^n)"
    ],
    "why": "T(n) = T(n−1) + 1 เรียกต่อครั้งเดียวและ n ลดลงทีละ 1 → n ชั้น ชั้นละ Θ(1) → Θ(n)"
  },
  {
    "id": "t31",
    "source": "new",
    "code": "int f(int n) {\n  if (n == 0) return 0;\n  int s = 0;\n  for (int i = 0; i < n; i++) s++;\n  return s + f(n - 1);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(n)",
      "Θ(n^3)",
      "Θ(n^2)",
      "Θ(2^n)",
      "Θ(n log n)"
    ],
    "why": "T(n) = T(n−1) + n → n + (n−1) + ... + 1 = n(n+1)/2 → Θ(n^2) (แบบเดียวกับ selection sort ที่เขียนแบบ recursive)"
  },
  {
    "id": "t32",
    "source": "new",
    "code": "int f(int n) {\n  if (n == 0) return 1;\n  return f(n - 1) + f(n - 1);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(2^n)",
    "choices": [
      "Θ(2^n)",
      "Θ(n log n)",
      "Θ(2^(n/2))",
      "Θ(n^2)",
      "Θ(n)"
    ],
    "why": "T(n) = 2T(n−1) + 1 ลึก n ชั้น จำนวน call เพิ่มเป็น 2 เท่าทุกชั้น → 1 + 2 + 4 + ... + 2^n = 2^(n+1) − 1 → Θ(2^n)"
  },
  {
    "id": "t33",
    "source": "new",
    "code": "long long fib(int n) {\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(φ^n)",
    "choices": [
      "Θ(φ^n)",
      "Θ(n)",
      "Θ(2^(n/2))",
      "Θ(2^n)",
      "Θ(n^2)"
    ],
    "why": "T(n) = T(n−1) + T(n−2) + 1 จำนวน call โตแบบเดียวกับเลข Fibonacci คือ Θ(φ^n) เมื่อ φ = (1+√5)/2 ≈ 1.618 — Θ(2^n) ผิดเพราะเป็นแค่ขอบบน (O) และ 2^(n/2) ≈ 1.414^n เป็นแค่ขอบล่าง (Ω) ฐานต่างกันคือคนละ class"
  },
  {
    "id": "t34",
    "source": "new",
    "code": "int f(int n) {\n  if (n <= 0) return 1;\n  return f(n - 2) + f(n - 2);\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(2^(n/2))",
    "choices": [
      "Θ(n)",
      "Θ(4^n)",
      "Θ(2^n)",
      "Θ(2^(n/2))",
      "Θ(n^2)"
    ],
    "why": "T(n) = 2T(n−2) + 1 n ลดทีละ 2 จึงลึก n/2 ชั้น จำนวน call เพิ่ม 2 เท่าทุกชั้น → ≈ 2^(n/2) = (√2)^n → Θ(2^(n/2)) ซึ่งไม่ใช่ Θ(2^n)"
  },
  {
    "id": "t35",
    "source": "new",
    "code": "vector<long long> memo; // ขนาด n+1, ทุกช่องเป็น -1\nlong long f(int n) {\n  if (n <= 1) return n;\n  if (memo[n] != -1) return memo[n];\n  return memo[n] = f(n - 1) + f(n - 2);\n}",
    "ask": "ให้ n คือ parameter ของการเรียก f(n) ครั้งแรก (memo ถูกเตรียมไว้แล้ว)",
    "answer": "Θ(n)",
    "choices": [
      "Θ(2^n)",
      "Θ(n log n)",
      "Θ(n)",
      "Θ(φ^n)",
      "Θ(n^2)"
    ],
    "why": "เป็น top-down DP (memoization) แต่ละค่า f(k) ถูกคำนวณจริงแค่ครั้งเดียว (ครั้งต่อไปคืน memo[k] ทันทีใน Θ(1)) มี n+1 subproblem แต่ละตัวทำงาน Θ(1) และถูกเรียกไม่เกิน 2 ครั้ง → Θ(n)"
  },
  {
    "id": "t36",
    "source": "new",
    "code": "int f(vector<int> a, int i) {   // a ส่งแบบ by value\n  if (i == a.size()) return 0;\n  return a[i] + f(a, i + 1);\n}\n// เรียกใช้ครั้งแรก: f(a, 0)",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(2^n)",
      "Θ(n log n)",
      "Θ(n^2)",
      "Θ(log n)",
      "Θ(n)"
    ],
    "why": "มีการเรียก f ทั้งหมด n+1 ครั้ง แต่ทุกครั้ง a ถูกส่งแบบ by value จึงต้อง copy vector ขนาด n ซึ่งใช้ Θ(n) ต่อครั้ง → (n+1)·n = Θ(n^2) ถ้าเปลี่ยนเป็น `vector<int> &a` จะเหลือ Θ(n)"
  },
  {
    "id": "t37",
    "source": "new",
    "code": "vector<int> f(int n) {\n  vector<int> v;\n  for (int i = 0; i < n; i++)\n    v.push_back(i);\n  return v;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n√n)",
      "Θ(n^2)",
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(n)"
    ],
    "why": "push_back ใช้เวลา amortized Θ(1) (เมื่อเต็มจะขยาย capacity เป็น 2 เท่า งาน copy รวม 1 + 2 + 4 + ... < 2n) → n ครั้งรวม Θ(n)"
  },
  {
    "id": "t38",
    "source": "new",
    "code": "vector<int> f(int n) {\n  vector<int> v;\n  for (int i = 0; i < n; i++)\n    v.insert(v.begin(), i);\n  return v;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(n)",
      "Θ(n^2)",
      "Θ(n^3)",
      "Θ(log n)",
      "Θ(n log n)"
    ],
    "why": "insert ที่หัว vector ต้องเลื่อนข้อมูลเดิมทุกตัวไปทางขวา ครั้งที่ i ใช้ Θ(i) → 0 + 1 + ... + (n−1) = Θ(n^2)"
  },
  {
    "id": "t39",
    "source": "new",
    "code": "list<int> f(int n) {\n  list<int> l;\n  for (int i = 0; i < n; i++)\n    l.insert(l.begin(), i);\n  return l;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(1)",
      "Θ(log n)",
      "Θ(n)",
      "Θ(n^2)",
      "Θ(n log n)"
    ],
    "why": "list เป็น doubly linked list การ insert ที่ตำแหน่ง iterator ทำได้ Θ(1) (แค่ต่อ pointer ไม่ต้องเลื่อนข้อมูล) → n ครั้งรวม Θ(n) ต่างจาก vector ที่ insert หัวได้ Θ(n^2)"
  },
  {
    "id": "t40",
    "source": "new",
    "code": "int f(int n) {\n  set<int> s;\n  for (int i = 0; i < n; i++)\n    s.insert(i);\n  return s.size();\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n log n)",
    "choices": [
      "Θ(n^2)",
      "Θ(log n)",
      "Θ(n log^2 n)",
      "Θ(n log n)",
      "Θ(n)"
    ],
    "why": "set เป็น balanced BST (red-black tree) insert ครั้งที่ i ใช้ Θ(log i) → log 1 + log 2 + ... + log n = log(n!) = Θ(n log n)"
  },
  {
    "id": "t41",
    "source": "new",
    "code": "int f(int n) {\n  map<int,int> m;\n  for (int i = 0; i < n; i++)\n    m[i % 10]++;\n  return m.size();\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n log n)",
      "Θ(n^2)",
      "Θ(log n)",
      "Θ(1)",
      "Θ(n)"
    ],
    "why": "key มีได้แค่ 0..9 ทำให้ map มีขนาดไม่เกิน 10 ตลอด operator[] จึงใช้ Θ(log 10) = Θ(1) ต่อครั้ง → n ครั้งรวม Θ(n) (log ขึ้นกับขนาดของ map ไม่ใช่จำนวนรอบ)"
  },
  {
    "id": "t42",
    "source": "new",
    "code": "void f(vector<int> &a) {\n  while (!a.empty())\n    a.erase(a.begin());\n}",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(n)",
      "Θ(n^2)",
      "Θ(1)",
      "Θ(n log n)",
      "Θ(log n)"
    ],
    "why": "erase ตัวแรกของ vector ต้องเลื่อนข้อมูลที่เหลือทั้งหมดมาทางซ้าย เมื่อเหลือ k ตัวใช้ Θ(k) → (n−1) + (n−2) + ... + 0 = Θ(n^2) (ถ้าใช้ pop_back จะเหลือ Θ(n))"
  },
  {
    "id": "t43",
    "source": "new",
    "code": "int f(vector<int> &a) {  // ข้อมูลใน a ไม่ซ้ำกัน\n  set<int> s;\n  int cnt = 0;\n  for (int i = 0; i < a.size(); i++) {\n    if (s.find(a[i]) != s.end()) cnt++;\n    s.insert(a[i]);\n  }\n  return cnt;\n}",
    "ask": "ให้ n คือขนาดของ a (ข้อมูลไม่ซ้ำกัน)",
    "answer": "Θ(n log n)",
    "choices": [
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(n^2)",
      "Θ(n^2 log n)",
      "Θ(n)"
    ],
    "why": "ข้อมูลไม่ซ้ำจึงทำให้ set มีขนาด i ในรอบที่ i ทั้ง find และ insert ใช้ Θ(log i) → Σ log i = Θ(n log n)"
  },
  {
    "id": "t44",
    "source": "new",
    "code": "int f(vector<int> &a, int k) {\n  sort(a.begin(), a.end());\n  int cnt = 0;\n  for (int i = 0; i < a.size(); i++)\n    cnt += upper_bound(a.begin(), a.end(), a[i] + k)\n           - a.begin() - i - 1;\n  return cnt;\n}",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(n log n)",
    "choices": [
      "Θ(log n)",
      "Θ(n)",
      "Θ(n^2)",
      "Θ(n^2 log n)",
      "Θ(n log n)"
    ],
    "why": "sort ใช้ Θ(n log n) แล้ว upper_bound เป็น binary search Θ(log n) ทำ n ครั้ง → n log n + n log n = Θ(n log n)"
  },
  {
    "id": "t45",
    "source": "new",
    "code": "int f(int n) {\n  priority_queue<int> pq;\n  for (int i = 0; i < n; i++)\n    pq.push(i);\n  return pq.top();\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n log n)",
    "choices": [
      "Θ(log n)",
      "Θ(n^2)",
      "Θ(1)",
      "Θ(n log n)",
      "Θ(n)"
    ],
    "why": "pq เป็น max-heap ค่า i ที่ push เข้าไปมากกว่าทุกตัวใน heap เสมอ fixUp จึงต้องเลื่อนจากใบขึ้นไปถึงราก ใช้ Θ(log i) ต่อครั้ง → Σ log i = log(n!) = Θ(n log n)"
  },
  {
    "id": "t46",
    "source": "new",
    "code": "int f(vector<int> &a) {\n  priority_queue<int> pq(a.begin(), a.end());\n  return pq.top();\n}",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n^2)",
      "Θ(1)",
      "Θ(n)",
      "Θ(log n)",
      "Θ(n log n)"
    ],
    "why": "constructor ที่รับช่วงข้อมูลสร้าง heap ด้วย make_heap (fixDown จากปมกลาง mSize/2−1 ย้อนกลับไปถึงราก) ซึ่งใช้ Θ(n) ไม่ใช่ n log n เพราะปมส่วนใหญ่อยู่ใกล้ใบ fixDown สั้น ส่วน top() ใช้ Θ(1)"
  },
  {
    "id": "t47",
    "source": "new",
    "code": "int f(vector<int> &a, int k) {  // a เรียงจากน้อยไปมาก\n  int n = a.size(), j = 0, best = 0;\n  for (int i = 0; i < n; i++) {\n    while (j < n && a[j] - a[i] <= k) j++;\n    best = max(best, j - i);\n  }\n  return best;\n}",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n)",
      "Θ(n√n)",
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(n^2)"
    ],
    "why": "แม้มี while ซ้อนใน for แต่ j ไม่เคยถูก reset และเพิ่มขึ้นได้รวมกันไม่เกิน n ครั้งตลอดทั้ง function (two pointers) → งานรวม n (loop นอก) + n (loop ใน รวมทุกรอบ) = Θ(n)"
  },
  {
    "id": "t48",
    "source": "new",
    "code": "vector<int> f(vector<int> &a) {\n  int n = a.size();\n  vector<int> res(n, -1);\n  stack<int> st;\n  for (int i = 0; i < n; i++) {\n    while (!st.empty() && a[st.top()] < a[i]) {\n      res[st.top()] = i;\n      st.pop();\n    }\n    st.push(i);\n  }\n  return res;\n}",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n^2)",
      "Θ(n√n)",
      "Θ(n)",
      "Θ(n log n)",
      "Θ(log n)"
    ],
    "why": "แต่ละ index ถูก push เข้า stack ครั้งเดียว จึงถูก pop ได้ไม่เกินครั้งเดียว → จำนวนรอบของ while รวมทุกรอบของ for ไม่เกิน n (amortized) → Θ(n)"
  },
  {
    "id": "t49",
    "source": "new",
    "code": "int f(int n) {\n  int s = 0;\n  for (int i = 0; i < n; i++) {\n    int j = 0;\n    while (j < i) j++;\n    s += j;\n  }\n  return s;\n}",
    "ask": "ให้ n คือ parameter n",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(n)",
      "Θ(n log n)",
      "Θ(n^3)",
      "Θ(n^2)",
      "Θ(log n)"
    ],
    "why": "j ถูก reset เป็น 0 ทุกรอบของ loop นอก while จึงทำ i รอบในรอบที่ i → 0 + 1 + ... + (n−1) = Θ(n^2) (ต่างจาก two pointers ที่ตัวชี้ไม่ย้อนกลับ)"
  },
  {
    "id": "t50",
    "source": "new",
    "code": "int f(vector<int> &a) {\n  set<int> s;\n  for (int i = 0; i < a.size(); i++) {\n    s.insert(a[i]);\n    while (s.size() > 3) s.erase(s.begin());\n  }\n  return *s.begin();\n}",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(n)",
    "choices": [
      "Θ(n)",
      "Θ(log n)",
      "Θ(n log^2 n)",
      "Θ(n log n)",
      "Θ(n^2)"
    ],
    "why": "while ทำให้ set มีขนาดไม่เกิน 3 (ก่อน insert มี ≤ 3 จึงมีได้ไม่เกิน 4) ทุก operation บน set จึงเป็น Θ(1) และ while ลบได้ไม่เกิน 1 ตัวต่อรอบ → Θ(n) (ไม่ใช่ n log n เพราะ set ไม่ได้โตตาม n)"
  },
  {
    "id": "t51",
    "source": "new",
    "code": "int sum(vector<int> &a) {\n  int s = 0;\n  for (int x : a) s += x;\n  return s;\n}\nint f(vector<int> &a) {\n  int c = 0;\n  for (int i = 0; i < a.size(); i++)\n    if (a[i] * a.size() > sum(a)) c++;\n  return c;\n}",
    "ask": "ให้ n คือขนาดของ a",
    "answer": "Θ(n^2)",
    "choices": [
      "Θ(n^3)",
      "Θ(n^2)",
      "Θ(1)",
      "Θ(n)",
      "Θ(n log n)"
    ],
    "why": "เงื่อนไข if เรียก sum(a) ซึ่งวนครบ n ตัว (Θ(n)) ในทุกรอบของ loop n รอบ → Θ(n^2) — ถ้าคำนวณ sum(a) ครั้งเดียวก่อน loop จะเหลือ Θ(n)"
  }
];

export const RECTREE = [
  {
    "id": "r01",
    "source": "2023",
    "code": "void test(int n) {\n  if (n > 0) {\n    if (n % 2 == 0) {\n      test(n/2);\n      test(n/2);\n    } else {\n      test(n-1);\n    }\n  }\n}",
    "call": "test(10)",
    "calls": 25,
    "leaves": 8,
    "depth": 5,
    "tree": {
      "v": "10",
      "c": [
        {
          "v": "5",
          "c": [
            {
              "v": "4",
              "c": [
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    },
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    }
                  ]
                },
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    },
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "v": "5",
          "c": [
            {
              "v": "4",
              "c": [
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    },
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    }
                  ]
                },
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    },
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "n คู่ (n > 0) → เรียก test(n/2) 2 ครั้ง, n คี่ → เรียก test(n−1) 1 ครั้ง, test(0) ไม่เรียกต่อเพราะเงื่อนไข n > 0 เป็นเท็จ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 2 + 4 + 8 + 8 = 25 call, ใบ (call ที่ไม่เรียกต่อ) 8 ปม, ลึกสุด 5 ชั้น"
  },
  {
    "id": "r02",
    "source": "new",
    "code": "void f(int n) {\n  if (n <= 1) return;\n  f(n - 1);\n  f(n - 2);\n}",
    "call": "f(5)",
    "calls": 15,
    "leaves": 8,
    "depth": 4,
    "tree": {
      "v": "5",
      "c": [
        {
          "v": "4",
          "c": [
            {
              "v": "3",
              "c": [
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": []
                    },
                    {
                      "v": "0",
                      "c": []
                    }
                  ]
                },
                {
                  "v": "1",
                  "c": []
                }
              ]
            },
            {
              "v": "2",
              "c": [
                {
                  "v": "1",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            }
          ]
        },
        {
          "v": "3",
          "c": [
            {
              "v": "2",
              "c": [
                {
                  "v": "1",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            },
            {
              "v": "1",
              "c": []
            }
          ]
        }
      ]
    },
    "why": "n ≥ 2 → เรียก f(n−1) แล้ว f(n−2) (โครงสร้างแบบ Fibonacci), f(1) และ f(0) ไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 4 + 6 + 2 = 15 call, ใบ (call ที่ไม่เรียกต่อ) 8 ปม, ลึกสุด 4 ชั้น"
  },
  {
    "id": "r03",
    "source": "new",
    "code": "void f(int n) {\n  if (n <= 0) return;\n  f(n - 1);\n  f(n - 1);\n}",
    "call": "f(3)",
    "calls": 15,
    "leaves": 8,
    "depth": 3,
    "tree": {
      "v": "3",
      "c": [
        {
          "v": "2",
          "c": [
            {
              "v": "1",
              "c": [
                {
                  "v": "0",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            },
            {
              "v": "1",
              "c": [
                {
                  "v": "0",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            }
          ]
        },
        {
          "v": "2",
          "c": [
            {
              "v": "1",
              "c": [
                {
                  "v": "0",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            },
            {
              "v": "1",
              "c": [
                {
                  "v": "0",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "n ≥ 1 → เรียก f(n−1) 2 ครั้ง ต้นไม้จึงเป็น full binary tree, f(0) ไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 4 + 8 = 15 call, ใบ (call ที่ไม่เรียกต่อ) 8 ปม, ลึกสุด 3 ชั้น"
  },
  {
    "id": "r04",
    "source": "new",
    "code": "void f(int n) {\n  if (n <= 1) return;\n  f(n / 2);\n  f(n / 3);\n}",
    "call": "f(12)",
    "calls": 13,
    "leaves": 7,
    "depth": 3,
    "tree": {
      "v": "12",
      "c": [
        {
          "v": "6",
          "c": [
            {
              "v": "3",
              "c": [
                {
                  "v": "1",
                  "c": []
                },
                {
                  "v": "1",
                  "c": []
                }
              ]
            },
            {
              "v": "2",
              "c": [
                {
                  "v": "1",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            }
          ]
        },
        {
          "v": "4",
          "c": [
            {
              "v": "2",
              "c": [
                {
                  "v": "1",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            },
            {
              "v": "1",
              "c": []
            }
          ]
        }
      ]
    },
    "why": "n ≥ 2 → เรียก f(n/2) แล้ว f(n/3) (หารปัดเศษทิ้งแบบ int), f(1) และ f(0) ไม่เรียกต่อ กิ่งซ้ายจึงลึกกว่ากิ่งขวา ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 4 + 6 = 13 call, ใบ (call ที่ไม่เรียกต่อ) 7 ปม, ลึกสุด 3 ชั้น"
  },
  {
    "id": "r05",
    "source": "new",
    "code": "void f(int n) {\n  if (n <= 2) return;\n  f(n - 1);\n  f(n - 3);\n}",
    "call": "f(7)",
    "calls": 17,
    "leaves": 9,
    "depth": 5,
    "tree": {
      "v": "7",
      "c": [
        {
          "v": "6",
          "c": [
            {
              "v": "5",
              "c": [
                {
                  "v": "4",
                  "c": [
                    {
                      "v": "3",
                      "c": [
                        {
                          "v": "2",
                          "c": []
                        },
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    },
                    {
                      "v": "1",
                      "c": []
                    }
                  ]
                },
                {
                  "v": "2",
                  "c": []
                }
              ]
            },
            {
              "v": "3",
              "c": [
                {
                  "v": "2",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            }
          ]
        },
        {
          "v": "4",
          "c": [
            {
              "v": "3",
              "c": [
                {
                  "v": "2",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            },
            {
              "v": "1",
              "c": []
            }
          ]
        }
      ]
    },
    "why": "n ≥ 3 → เรียก f(n−1) แล้ว f(n−3), f(n) ที่ n ≤ 2 ไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 4 + 6 + 2 + 2 = 17 call, ใบ (call ที่ไม่เรียกต่อ) 9 ปม, ลึกสุด 5 ชั้น"
  },
  {
    "id": "r06",
    "source": "new",
    "code": "void f(int n) {\n  if (n <= 1) return;\n  f(n / 3);\n  f(n / 3);\n  f(n / 3);\n}",
    "call": "f(9)",
    "calls": 13,
    "leaves": 9,
    "depth": 2,
    "tree": {
      "v": "9",
      "c": [
        {
          "v": "3",
          "c": [
            {
              "v": "1",
              "c": []
            },
            {
              "v": "1",
              "c": []
            },
            {
              "v": "1",
              "c": []
            }
          ]
        },
        {
          "v": "3",
          "c": [
            {
              "v": "1",
              "c": []
            },
            {
              "v": "1",
              "c": []
            },
            {
              "v": "1",
              "c": []
            }
          ]
        },
        {
          "v": "3",
          "c": [
            {
              "v": "1",
              "c": []
            },
            {
              "v": "1",
              "c": []
            },
            {
              "v": "1",
              "c": []
            }
          ]
        }
      ]
    },
    "why": "n ≥ 2 → เรียก f(n/3) 3 ครั้ง (ต้นไม้ 3 กิ่ง), f(1) ไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 3 + 9 = 13 call, ใบ (call ที่ไม่เรียกต่อ) 9 ปม, ลึกสุด 2 ชั้น"
  },
  {
    "id": "r07",
    "source": "new",
    "code": "void f(int n) {\n  for (int i = 0; i < n; i++)\n    f(i);\n}",
    "call": "f(4)",
    "calls": 16,
    "leaves": 8,
    "depth": 4,
    "tree": {
      "v": "4",
      "c": [
        {
          "v": "0",
          "c": []
        },
        {
          "v": "1",
          "c": [
            {
              "v": "0",
              "c": []
            }
          ]
        },
        {
          "v": "2",
          "c": [
            {
              "v": "0",
              "c": []
            },
            {
              "v": "1",
              "c": [
                {
                  "v": "0",
                  "c": []
                }
              ]
            }
          ]
        },
        {
          "v": "3",
          "c": [
            {
              "v": "0",
              "c": []
            },
            {
              "v": "1",
              "c": [
                {
                  "v": "0",
                  "c": []
                }
              ]
            },
            {
              "v": "2",
              "c": [
                {
                  "v": "0",
                  "c": []
                },
                {
                  "v": "1",
                  "c": [
                    {
                      "v": "0",
                      "c": []
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "f(n) เรียก f(0), f(1), ..., f(n−1) ตามลำดับ ไม่มี base case แบบ if แต่ f(0) ไม่เข้า loop จึงไม่เรียกต่อ (จำนวน call ของ f(n) = 2^n) ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 4 + 6 + 4 + 1 = 16 call, ใบ (call ที่ไม่เรียกต่อ) 8 ปม, ลึกสุด 4 ชั้น"
  },
  {
    "id": "r08",
    "source": "new",
    "code": "void f(int n) {\n  for (int i = 1; i < n; i *= 2)\n    f(i);\n}",
    "call": "f(9)",
    "calls": 16,
    "leaves": 8,
    "depth": 4,
    "tree": {
      "v": "9",
      "c": [
        {
          "v": "1",
          "c": []
        },
        {
          "v": "2",
          "c": [
            {
              "v": "1",
              "c": []
            }
          ]
        },
        {
          "v": "4",
          "c": [
            {
              "v": "1",
              "c": []
            },
            {
              "v": "2",
              "c": [
                {
                  "v": "1",
                  "c": []
                }
              ]
            }
          ]
        },
        {
          "v": "8",
          "c": [
            {
              "v": "1",
              "c": []
            },
            {
              "v": "2",
              "c": [
                {
                  "v": "1",
                  "c": []
                }
              ]
            },
            {
              "v": "4",
              "c": [
                {
                  "v": "1",
                  "c": []
                },
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": []
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "f(n) เรียก f(1), f(2), f(4), ... (ทุกกำลังของ 2 ที่น้อยกว่า n) ตามลำดับ, f(1) ไม่เข้า loop (1 < 1 เป็นเท็จ) จึงไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 4 + 6 + 4 + 1 = 16 call, ใบ (call ที่ไม่เรียกต่อ) 8 ปม, ลึกสุด 4 ชั้น"
  },
  {
    "id": "r09",
    "source": "new",
    "code": "void f(int n) {\n  if (n > 0) {\n    if (n % 3 == 0) {\n      f(n / 3);\n      f(n / 3);\n    } else {\n      f(n - 1);\n    }\n  }\n}",
    "call": "f(19)",
    "calls": 16,
    "leaves": 4,
    "depth": 5,
    "tree": {
      "v": "19",
      "c": [
        {
          "v": "18",
          "c": [
            {
              "v": "6",
              "c": [
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    }
                  ]
                },
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "v": "6",
              "c": [
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    }
                  ]
                },
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": [
                        {
                          "v": "0",
                          "c": []
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "n หาร 3 ลงตัว (n > 0) → เรียก f(n/3) 2 ครั้ง, ไม่ลงตัว → เรียก f(n−1) 1 ครั้ง, f(0) ไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 1 + 2 + 4 + 4 + 4 = 16 call, ใบ (call ที่ไม่เรียกต่อ) 4 ปม, ลึกสุด 5 ชั้น"
  },
  {
    "id": "r10",
    "source": "new",
    "code": "int c(int n, int k) {\n  if (k == 0 || k == n) return 1;\n  return c(n - 1, k - 1) + c(n - 1, k);\n}",
    "call": "c(5,2)",
    "calls": 19,
    "leaves": 10,
    "depth": 4,
    "tree": {
      "v": "5,2",
      "c": [
        {
          "v": "4,1",
          "c": [
            {
              "v": "3,0",
              "c": []
            },
            {
              "v": "3,1",
              "c": [
                {
                  "v": "2,0",
                  "c": []
                },
                {
                  "v": "2,1",
                  "c": [
                    {
                      "v": "1,0",
                      "c": []
                    },
                    {
                      "v": "1,1",
                      "c": []
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "v": "4,2",
          "c": [
            {
              "v": "3,1",
              "c": [
                {
                  "v": "2,0",
                  "c": []
                },
                {
                  "v": "2,1",
                  "c": [
                    {
                      "v": "1,0",
                      "c": []
                    },
                    {
                      "v": "1,1",
                      "c": []
                    }
                  ]
                }
              ]
            },
            {
              "v": "3,2",
              "c": [
                {
                  "v": "2,1",
                  "c": [
                    {
                      "v": "1,0",
                      "c": []
                    },
                    {
                      "v": "1,1",
                      "c": []
                    }
                  ]
                },
                {
                  "v": "2,2",
                  "c": []
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "คำนวณ C(n,k) แบบ recursive: ถ้า k == 0 หรือ k == n คืน 1 ทันที (ใบ) ไม่เช่นนั้นเรียก c(n−1,k−1) แล้ว c(n−1,k) ป้ายในปมเขียนเป็น \"n,k\" จำนวนใบเท่ากับค่า C(5,2) = 10 เพราะแต่ละใบคืนค่า 1 ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 4 + 6 + 6 = 19 call, ใบ (call ที่ไม่เรียกต่อ) 10 ปม, ลึกสุด 4 ชั้น"
  },
  {
    "id": "r11",
    "source": "new",
    "code": "void ms(int l, int r) {   // ช่วง [l, r)\n  if (r - l <= 1) return;\n  int m = (l + r) / 2;\n  ms(l, m);\n  ms(m, r);\n  // merge ...\n}",
    "call": "ms(0,6)",
    "calls": 11,
    "leaves": 6,
    "depth": 3,
    "tree": {
      "v": "0,6",
      "c": [
        {
          "v": "0,3",
          "c": [
            {
              "v": "0,1",
              "c": []
            },
            {
              "v": "1,3",
              "c": [
                {
                  "v": "1,2",
                  "c": []
                },
                {
                  "v": "2,3",
                  "c": []
                }
              ]
            }
          ]
        },
        {
          "v": "3,6",
          "c": [
            {
              "v": "3,4",
              "c": []
            },
            {
              "v": "4,6",
              "c": [
                {
                  "v": "4,5",
                  "c": []
                },
                {
                  "v": "5,6",
                  "c": []
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "โครงสร้างการเรียกของ merge sort: ช่วง [l,r) ที่ยาว ≥ 2 แบ่งที่ m = (l+r)/2 แล้วเรียก ms(l,m), ms(m,r) ช่วงยาว 1 ไม่เรียกต่อ ป้ายในปมเขียนเป็น \"l,r\" จำนวนใบเท่ากับจำนวนข้อมูล 6 ตัว ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 4 + 4 = 11 call, ใบ (call ที่ไม่เรียกต่อ) 6 ปม, ลึกสุด 3 ชั้น"
  },
  {
    "id": "r12",
    "source": "new",
    "code": "long long pw(int n) {   // คำนวณ 2^n\n  if (n == 0) return 1;\n  if (n % 2 == 0) return pw(n / 2) * pw(n / 2);\n  return 2 * pw(n - 1);\n}",
    "call": "pw(6)",
    "calls": 13,
    "leaves": 4,
    "depth": 4,
    "tree": {
      "v": "6",
      "c": [
        {
          "v": "3",
          "c": [
            {
              "v": "2",
              "c": [
                {
                  "v": "1",
                  "c": [
                    {
                      "v": "0",
                      "c": []
                    }
                  ]
                },
                {
                  "v": "1",
                  "c": [
                    {
                      "v": "0",
                      "c": []
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "v": "3",
          "c": [
            {
              "v": "2",
              "c": [
                {
                  "v": "1",
                  "c": [
                    {
                      "v": "0",
                      "c": []
                    }
                  ]
                },
                {
                  "v": "1",
                  "c": [
                    {
                      "v": "0",
                      "c": []
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "n คู่ (n > 0) → เรียก pw(n/2) 2 ครั้ง (ไม่ได้เก็บผลไว้ในตัวแปร จึงคำนวณซ้ำ), n คี่ → เรียก pw(n−1) 1 ครั้ง, pw(0) ไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 2 + 4 + 4 = 13 call, ใบ (call ที่ไม่เรียกต่อ) 4 ปม, ลึกสุด 4 ชั้น"
  },
  {
    "id": "r13",
    "source": "new",
    "code": "void f(int n) {\n  if (n < 3) return;\n  f(n - 1);\n  f(n - 2);\n  f(n - 3);\n}",
    "call": "f(5)",
    "calls": 13,
    "leaves": 9,
    "depth": 3,
    "tree": {
      "v": "5",
      "c": [
        {
          "v": "4",
          "c": [
            {
              "v": "3",
              "c": [
                {
                  "v": "2",
                  "c": []
                },
                {
                  "v": "1",
                  "c": []
                },
                {
                  "v": "0",
                  "c": []
                }
              ]
            },
            {
              "v": "2",
              "c": []
            },
            {
              "v": "1",
              "c": []
            }
          ]
        },
        {
          "v": "3",
          "c": [
            {
              "v": "2",
              "c": []
            },
            {
              "v": "1",
              "c": []
            },
            {
              "v": "0",
              "c": []
            }
          ]
        },
        {
          "v": "2",
          "c": []
        }
      ]
    },
    "why": "n ≥ 3 → เรียก f(n−1), f(n−2), f(n−3) ตามลำดับ (ต้นไม้ 3 กิ่ง), f(n) ที่ n < 3 ไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 3 + 6 + 3 = 13 call, ใบ (call ที่ไม่เรียกต่อ) 9 ปม, ลึกสุด 3 ชั้น"
  },
  {
    "id": "r14",
    "source": "new",
    "code": "void f(int n) {\n  if (n <= 1) return;\n  f(n - 1);\n  if (n % 2 == 0) f(n / 2);\n}",
    "call": "f(6)",
    "calls": 14,
    "leaves": 6,
    "depth": 5,
    "tree": {
      "v": "6",
      "c": [
        {
          "v": "5",
          "c": [
            {
              "v": "4",
              "c": [
                {
                  "v": "3",
                  "c": [
                    {
                      "v": "2",
                      "c": [
                        {
                          "v": "1",
                          "c": []
                        },
                        {
                          "v": "1",
                          "c": []
                        }
                      ]
                    }
                  ]
                },
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "1",
                      "c": []
                    },
                    {
                      "v": "1",
                      "c": []
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "v": "3",
          "c": [
            {
              "v": "2",
              "c": [
                {
                  "v": "1",
                  "c": []
                },
                {
                  "v": "1",
                  "c": []
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "n ≥ 2 → เรียก f(n−1) เสมอ และถ้า n คู่จะเรียก f(n/2) เพิ่มอีกครั้ง, f(1) ไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 2 + 4 + 3 + 2 = 14 call, ใบ (call ที่ไม่เรียกต่อ) 6 ปม, ลึกสุด 5 ชั้น"
  },
  {
    "id": "r15",
    "source": "new",
    "code": "void f(int n) {\n  if (n <= 1) return;\n  f(n - 2);\n  f(n / 2);\n}",
    "call": "f(8)",
    "calls": 19,
    "leaves": 10,
    "depth": 4,
    "tree": {
      "v": "8",
      "c": [
        {
          "v": "6",
          "c": [
            {
              "v": "4",
              "c": [
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "0",
                      "c": []
                    },
                    {
                      "v": "1",
                      "c": []
                    }
                  ]
                },
                {
                  "v": "2",
                  "c": [
                    {
                      "v": "0",
                      "c": []
                    },
                    {
                      "v": "1",
                      "c": []
                    }
                  ]
                }
              ]
            },
            {
              "v": "3",
              "c": [
                {
                  "v": "1",
                  "c": []
                },
                {
                  "v": "1",
                  "c": []
                }
              ]
            }
          ]
        },
        {
          "v": "4",
          "c": [
            {
              "v": "2",
              "c": [
                {
                  "v": "0",
                  "c": []
                },
                {
                  "v": "1",
                  "c": []
                }
              ]
            },
            {
              "v": "2",
              "c": [
                {
                  "v": "0",
                  "c": []
                },
                {
                  "v": "1",
                  "c": []
                }
              ]
            }
          ]
        }
      ]
    },
    "why": "n ≥ 2 → เรียก f(n−2) แล้ว f(n/2), f(1) และ f(0) ไม่เรียกต่อ ตัวเลขในปม = ค่า parameter ของ call นั้น วาดลูกเรียงซ้ายไปขวาตามลำดับการเรียก — จำนวน call แต่ละชั้น (ชั้น 0 = ราก): 1 + 2 + 4 + 8 + 4 = 19 call, ใบ (call ที่ไม่เรียกต่อ) 10 ปม, ลึกสุด 4 ชั้น"
  }
];

export const AVLQ = [
  {
    "id": "a01",
    "source": "new",
    "q": "ถ้า AVL tree มีข้อมูลอยู่ภายใน 2 ตัวคือ 1, 2 จะมี AVL tree ที่แตกต่างกัน (ต่างรูปร่างหรือต่างค่าในปม) ได้กี่ต้น และจงวาดทุกต้น",
    "answer": "2",
    "why": "ราก 1 ลูกขวา 2 หรือ ราก 2 ลูกซ้าย 1 → ทั้งสองต้นสูง 1 ต่างความสูงซ้ายขวาเพียง 1 จึงเป็น AVL ทั้งคู่ ได้ 2 ต้น",
    "trees": [
      {
        "v": "1",
        "c": [
          null,
          {
            "v": "2",
            "c": []
          }
        ]
      },
      {
        "v": "2",
        "c": [
          {
            "v": "1",
            "c": []
          },
          null
        ]
      }
    ]
  },
  {
    "id": "a02",
    "source": "new",
    "q": "ถ้า AVL tree มีข้อมูลอยู่ภายใน 3 ตัวคือ 1, 2, 3 จะมี AVL tree ที่แตกต่างกัน (ต่างรูปร่างหรือต่างค่าในปม) ได้กี่ต้น และจงวาดทุกต้น",
    "answer": "1",
    "why": "3 ปมถ้าสูง 2 จะเป็นสายยาว (รากมีลูกข้างเดียวที่สูง 1 อีกข้างสูง −1 ต่างกัน 2) ผิดกฎ จึงต้องสูง 1 ซึ่งมีรูปเดียวคือรากมีลูกซ้ายขวาครบ ค่าในปมของ BST ถูกกำหนดตายตัว (ราก 2) → 1 ต้น",
    "trees": [
      {
        "v": "2",
        "c": [
          {
            "v": "1",
            "c": []
          },
          {
            "v": "3",
            "c": []
          }
        ]
      }
    ]
  },
  {
    "id": "a03",
    "source": "2023",
    "q": "ถ้า AVL tree มีข้อมูลอยู่ภายใน 4 ตัวคือ 1, 2, 3, 4 จะมี AVL tree ที่แตกต่างกัน (ต่างรูปร่างหรือต่างค่าในปม) ได้กี่ต้น และจงวาดทุกต้น",
    "answer": "4",
    "why": "AVL 4 ปมต้องสูง 2 (สูง 1 จุได้แค่ 3 ปม, สูง 3 คือสายยาวผิดกฎ) รากต้องมี subtree ขนาด 1 กับ 2 (ถ้าแบ่ง 0 กับ 3 ความสูงซ้ายขวาต่างกัน 2) → รากเป็น 2 (ซ้ายมี 1 ตัว) หรือ 3 (ขวามี 1 ตัว) และ subtree ขนาด 2 มี 2 รูป (มีลูกซ้ายหรือลูกขวา) → 2 × 2 = 4 ต้น แต่ละรูปใส่ค่าแบบ BST ได้แบบเดียว",
    "trees": [
      {
        "v": "2",
        "c": [
          {
            "v": "1",
            "c": []
          },
          {
            "v": "3",
            "c": [
              null,
              {
                "v": "4",
                "c": []
              }
            ]
          }
        ]
      },
      {
        "v": "2",
        "c": [
          {
            "v": "1",
            "c": []
          },
          {
            "v": "4",
            "c": [
              {
                "v": "3",
                "c": []
              },
              null
            ]
          }
        ]
      },
      {
        "v": "3",
        "c": [
          {
            "v": "1",
            "c": [
              null,
              {
                "v": "2",
                "c": []
              }
            ]
          },
          {
            "v": "4",
            "c": []
          }
        ]
      },
      {
        "v": "3",
        "c": [
          {
            "v": "2",
            "c": [
              {
                "v": "1",
                "c": []
              },
              null
            ]
          },
          {
            "v": "4",
            "c": []
          }
        ]
      }
    ]
  },
  {
    "id": "a04",
    "source": "new",
    "q": "ถ้า AVL tree มีข้อมูลอยู่ภายใน 5 ตัวคือ 1, 2, 3, 4, 5 จะมี AVL tree ที่แตกต่างกัน (ต่างรูปร่างหรือต่างค่าในปม) ได้กี่ต้น และจงวาดทุกต้น",
    "answer": "6",
    "why": "AVL 5 ปมต้องสูง 2 (สูง 1 จุได้แค่ 3 ปม, สูง 3 ต้องมีอย่างน้อย 7 ปม) แบ่งซ้าย/ขวาของรากได้เป็น (2,2) → 2 × 2 = 4 ต้น, (1,3) → 1 ต้น (subtree 3 ปมเป็น AVL ได้แบบเดียว), (3,1) → 1 ต้น ส่วน (0,4) และ (4,0) ผิดกฎ → รวม 4 + 1 + 1 = 6 ต้น",
    "trees": [
      {
        "v": "2",
        "c": [
          {
            "v": "1",
            "c": []
          },
          {
            "v": "4",
            "c": [
              {
                "v": "3",
                "c": []
              },
              {
                "v": "5",
                "c": []
              }
            ]
          }
        ]
      },
      {
        "v": "3",
        "c": [
          {
            "v": "1",
            "c": [
              null,
              {
                "v": "2",
                "c": []
              }
            ]
          },
          {
            "v": "4",
            "c": [
              null,
              {
                "v": "5",
                "c": []
              }
            ]
          }
        ]
      },
      {
        "v": "3",
        "c": [
          {
            "v": "1",
            "c": [
              null,
              {
                "v": "2",
                "c": []
              }
            ]
          },
          {
            "v": "5",
            "c": [
              {
                "v": "4",
                "c": []
              },
              null
            ]
          }
        ]
      },
      {
        "v": "3",
        "c": [
          {
            "v": "2",
            "c": [
              {
                "v": "1",
                "c": []
              },
              null
            ]
          },
          {
            "v": "4",
            "c": [
              null,
              {
                "v": "5",
                "c": []
              }
            ]
          }
        ]
      },
      {
        "v": "3",
        "c": [
          {
            "v": "2",
            "c": [
              {
                "v": "1",
                "c": []
              },
              null
            ]
          },
          {
            "v": "5",
            "c": [
              {
                "v": "4",
                "c": []
              },
              null
            ]
          }
        ]
      },
      {
        "v": "4",
        "c": [
          {
            "v": "2",
            "c": [
              {
                "v": "1",
                "c": []
              },
              {
                "v": "3",
                "c": []
              }
            ]
          },
          {
            "v": "5",
            "c": []
          }
        ]
      }
    ]
  },
  {
    "id": "a05",
    "source": "new",
    "q": "ถ้า AVL tree มีข้อมูลอยู่ภายใน 6 ตัวคือ 1, 2, 3, 4, 5, 6 จะมี AVL tree ที่แตกต่างกัน (ต่างรูปร่างหรือต่างค่าในปม) ได้กี่ต้น และจงวาดทุกต้น",
    "answer": "4",
    "why": "AVL 6 ปมต้องสูง 2 (จุได้ไม่เกิน 7 ปม และสูง 3 ต้องมีอย่างน้อย 7 ปม) แบ่งซ้าย/ขวาของรากได้เป็น (2,3) → 2 × 1 = 2 ต้น และ (3,2) → 1 × 2 = 2 ต้น ส่วน (1,4) ทำให้ซ้ายสูง 0 ขวาสูง 2 ต่างกัน 2 ผิดกฎ → รวม 4 ต้น",
    "trees": [
      {
        "v": "3",
        "c": [
          {
            "v": "1",
            "c": [
              null,
              {
                "v": "2",
                "c": []
              }
            ]
          },
          {
            "v": "5",
            "c": [
              {
                "v": "4",
                "c": []
              },
              {
                "v": "6",
                "c": []
              }
            ]
          }
        ]
      },
      {
        "v": "3",
        "c": [
          {
            "v": "2",
            "c": [
              {
                "v": "1",
                "c": []
              },
              null
            ]
          },
          {
            "v": "5",
            "c": [
              {
                "v": "4",
                "c": []
              },
              {
                "v": "6",
                "c": []
              }
            ]
          }
        ]
      },
      {
        "v": "4",
        "c": [
          {
            "v": "2",
            "c": [
              {
                "v": "1",
                "c": []
              },
              {
                "v": "3",
                "c": []
              }
            ]
          },
          {
            "v": "5",
            "c": [
              null,
              {
                "v": "6",
                "c": []
              }
            ]
          }
        ]
      },
      {
        "v": "4",
        "c": [
          {
            "v": "2",
            "c": [
              {
                "v": "1",
                "c": []
              },
              {
                "v": "3",
                "c": []
              }
            ]
          },
          {
            "v": "6",
            "c": [
              {
                "v": "5",
                "c": []
              },
              null
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a06",
    "source": "new",
    "q": "ถ้า AVL tree มีข้อมูลอยู่ภายใน 7 ตัวคือ 1, 2, 3, 4, 5, 6, 7 จะมี AVL tree ที่แตกต่างกัน (ต่างรูปร่างหรือต่างค่าในปม) ได้กี่ต้น",
    "answer": "17",
    "why": "ให้ A(n, h) = จำนวน AVL ที่มี n ปมและสูง h: สูง 2 ได้ 1 ต้น (ต้นไม้สมบูรณ์ ราก 4) และสูง 3 ได้ 16 ต้น (ต้องเป็น Fibonacci tree ที่น้อยสุด 7 ปมพอดี: subtree ฝั่งสูงเป็น AVL 4 ปมสูง 2 มี 4 แบบ ฝั่งเตี้ยเป็น AVL 2 ปมสูง 1 มี 2 แบบ และสลับซ้าย/ขวาได้ 2 แบบ → 4 × 2 × 2 = 16) → รวม 1 + 16 = 17 ต้น (ตรวจด้วย program นับทุก BST ของ 1 ถึง 7 แล้วได้ 17)"
  },
  {
    "id": "a07",
    "source": "new",
    "q": "AVL tree ที่สูง 4 มีจำนวนปมน้อยที่สุดได้เท่าใด (ความสูงนับจำนวนเส้นเชื่อมจากรากถึงใบที่ลึกที่สุด (ปมเดียวสูง 0, ต้นไม้ว่างสูง −1))",
    "answer": "12",
    "why": "ให้ n(h) คือจำนวนปมน้อยสุดของ AVL สูง h (Fibonacci tree): n(h) = 1 + n(h−1) + n(h−2), n(0) = 1, n(1) = 2 → n(2) = 4, n(3) = 7, n(4) = 1 + 7 + 4 = 12"
  },
  {
    "id": "a08",
    "source": "new",
    "q": "AVL tree ที่สูง 6 มีจำนวนปมน้อยที่สุดได้เท่าใด (ความสูงนับจำนวนเส้นเชื่อมจากรากถึงใบที่ลึกที่สุด (ปมเดียวสูง 0, ต้นไม้ว่างสูง −1))",
    "answer": "33",
    "why": "n(h) = 1 + n(h−1) + n(h−2), n(0) = 1, n(1) = 2 → n(0) = 1, n(1) = 2, n(2) = 4, n(3) = 7, n(4) = 12, n(5) = 20, n(6) = 33"
  },
  {
    "id": "a09",
    "source": "new",
    "q": "AVL tree ที่มี 20 ปม จะสูงได้มากที่สุดเท่าใด (ความสูงนับจำนวนเส้นเชื่อมจากรากถึงใบที่ลึกที่สุด (ปมเดียวสูง 0, ต้นไม้ว่างสูง −1))",
    "answer": "5",
    "why": "จำนวนปมน้อยสุดของ AVL สูง h คือ n(0) = 1, n(1) = 2, n(2) = 4, n(3) = 7, n(4) = 12, n(5) = 20, n(6) = 33 เนื่องจาก n(5) = 20 ≤ 20 < n(6) = 33 → สูงได้มากสุด 5 (Fibonacci tree สูง 5 ใช้ 20 ปมพอดี)"
  },
  {
    "id": "a10",
    "source": "new",
    "q": "AVL tree ที่มี 50 ปม จะสูงได้มากที่สุดเท่าใด (ความสูงนับจำนวนเส้นเชื่อมจากรากถึงใบที่ลึกที่สุด (ปมเดียวสูง 0, ต้นไม้ว่างสูง −1))",
    "answer": "6",
    "why": "n(h) = 1 + n(h−1) + n(h−2): n(0) = 1, n(1) = 2, n(2) = 4, n(3) = 7, n(4) = 12, n(5) = 20, n(6) = 33, n(7) = 54 เนื่องจาก n(6) = 33 ≤ 50 < n(7) = 54 → สูงได้มากสุด 6 (สอดคล้องกับขอบเขต h < 1.44 log₂ n ≈ 8.1)"
  },
  {
    "id": "a11",
    "source": "new",
    "q": "binary tree ใดๆ ที่มี 20 ปม จะสูงได้น้อยที่สุดเท่าใด (ความสูงนับจำนวนเส้นเชื่อมจากรากถึงใบที่ลึกที่สุด (ปมเดียวสูง 0, ต้นไม้ว่างสูง −1))",
    "answer": "4",
    "why": "binary tree สูง h จุได้มากสุด 2^(h+1) − 1 ปม: สูง 3 จุได้ 15 ปม < 20 ส่วนสูง 4 จุได้ 31 ปม ≥ 20 → สูงน้อยสุด 4 (= ⌊log₂ 20⌋)"
  },
  {
    "id": "a12",
    "source": "new",
    "q": "binary search tree ที่เก็บข้อมูล 1, 2, 3, 4 (ไม่ซ้ำกัน) มีรูปร่างที่แตกต่างกันได้กี่ต้น",
    "answer": "14",
    "why": "จำนวน BST ของ n ค่าคือเลข Catalan C(n): C(0) = 1, C(n) = Σ C(i)·C(n−1−i) (เลือกราก แล้วด้านซ้ายมี i ตัว ด้านขวามี n−1−i ตัว) → C(1) = 1, C(2) = 2, C(3) = 5, C(4) = 1·5 + 1·2 + 2·1 + 5·1 = 14"
  },
  {
    "id": "a13",
    "source": "new",
    "q": "binary search tree ที่เก็บข้อมูล 1, 2, 3, 4 และสูง 3 (สูงที่สุดที่เป็นไปได้) มีกี่ต้น",
    "answer": "8",
    "why": "BST สูง n−1 คือสายยาว (ทุกปมมีลูกไม่เกิน 1) ในแต่ละปมยกเว้นปมสุดท้าย ต้องเลือกว่าสิ่งที่เหลือทั้งหมดอยู่ทางซ้าย (ค่าที่เหลือทั้งหมดน้อยกว่า → ปมนี้เป็นค่ามากสุด) หรือทางขวา (ปมนี้เป็นค่าน้อยสุด) → 2^(n−1) = 2^3 = 8 ต้น"
  },
  {
    "id": "a14",
    "source": "new",
    "q": "เริ่มจาก CP::priority_queue<int> ว่าง (max-heap, ใช้ std::less) แล้ว push ข้อมูล 5, 3, 8, 1, 9, 2 ตามลำดับ จงเขียนข้อมูลใน mData[0..5] หลัง push ครบ",
    "answer": "[9, 8, 5, 1, 3, 2]",
    "why": "push ใส่ท้าย array แล้ว fixUp (ลูกที่ i มีพ่อที่ (i−1)/2 ขยับขึ้นตราบที่ไม่น้อยกว่าพ่อ): push 5 → [5]; push 3 → [5,3]; push 8 → 8 > 5 ขึ้นราก → [8,3,5]; push 1 → [8,3,5,1]; push 9 → ตำแหน่ง 4 พ่อคือ 3 ขึ้น, พ่อคือ 8 ขึ้นอีก → [9,8,5,1,3]; push 2 → ตำแหน่ง 5 พ่อคือ 5 ไม่ขึ้น → [9,8,5,1,3,2]",
    "trees": [
      {
        "v": "9",
        "c": [
          {
            "v": "8",
            "c": [
              {
                "v": "1",
                "c": []
              },
              {
                "v": "3",
                "c": []
              }
            ]
          },
          {
            "v": "5",
            "c": [
              {
                "v": "2",
                "c": []
              },
              null
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a15",
    "source": "new",
    "q": "ต่อจากข้อก่อนหน้า (mData = [9, 8, 5, 1, 3, 2]) เรียก pop() 1 ครั้ง จงเขียนข้อมูลใน mData[0..4] หลัง pop",
    "answer": "[8, 3, 5, 1, 2]",
    "why": "pop: ย้ายตัวท้าย (2) ไปไว้ที่ราก ลด mSize แล้ว fixDown(0): ลูกของรากคือ 8 กับ 5 เลือกลูกที่มากกว่าคือ 8 ซึ่งมากกว่า 2 → 8 ขึ้นราก; ที่ตำแหน่ง 1 ลูกคือ 1 กับ 3 เลือก 3 ซึ่งมากกว่า 2 → 3 ขึ้น; ตำแหน่ง 4 ไม่มีลูก หยุด → [8, 3, 5, 1, 2]"
  },
  {
    "id": "a16",
    "source": "new",
    "q": "สร้าง CP::priority_queue<int> (max-heap) จาก vector [1, 2, 3, 4, 5, 6, 7] ด้วย constructor แบบ Better Method (copy ข้อมูลลง mData แล้ว fixDown(i) สำหรับ i = mSize/2−1 ลงไปจนถึง 0) จงเขียน mData หลังสร้างเสร็จ",
    "answer": "[7, 5, 6, 4, 2, 1, 3]",
    "why": "mSize = 7 จึงเริ่ม fixDown ที่ i = 2: ลูกคือ 6, 7 → 7 ขึ้น → [1,2,7,4,5,6,3]; i = 1: ลูกคือ 4, 5 → 5 ขึ้น → [1,5,7,4,2,6,3]; i = 0: ลูกคือ 5, 7 → 7 ขึ้น, ที่ตำแหน่ง 2 ลูกคือ 6, 3 → 6 ขึ้น → [7,5,6,4,2,1,3] (ทั้งหมดใช้ Θ(n))"
  },
  {
    "id": "a17",
    "source": "new",
    "q": "เพิ่มข้อมูล 1, 2, 3, 4, 5, 6, 7 ตามลำดับลงใน AVL tree ที่ว่างเปล่า จงวาด AVL tree ที่ได้ และบอกค่าที่ราก",
    "answer": "ราก 4 ได้ต้นไม้สมบูรณ์สูง 2 (preorder: 4 2 1 3 6 5 7)",
    "why": "เพิ่ม 3 → ปม 1 เอียงขวา 2 ระดับ (กรณีขวา-ขวา) หมุนซ้ายครั้งเดียวได้ราก 2; เพิ่ม 5 → ปม 3 เสียสมดุล หมุนซ้ายที่ 3 ได้ 2(1, 4(3,5)); เพิ่ม 6 → รากเสียสมดุล หมุนซ้ายที่ราก ได้ 4(2(1,3), 5(-,6)); เพิ่ม 7 → ปม 5 เสียสมดุล หมุนซ้ายได้ 6(5,7) → ต้นไม้สมบูรณ์ราก 4 สูง 2 (เพิ่มข้อมูลเรียงลำดับ 2^k − 1 ตัวลง AVL จะได้ต้นไม้สมบูรณ์)",
    "trees": [
      {
        "v": "4",
        "c": [
          {
            "v": "2",
            "c": [
              {
                "v": "1",
                "c": []
              },
              {
                "v": "3",
                "c": []
              }
            ]
          },
          {
            "v": "6",
            "c": [
              {
                "v": "5",
                "c": []
              },
              {
                "v": "7",
                "c": []
              }
            ]
          }
        ]
      }
    ]
  }
];
