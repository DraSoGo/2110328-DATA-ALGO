// Paper-exam section: lessons, multiple-choice bank, Part I drills and full mock papers
// in the format of the course's paper final (Part I written + Part II 70 MCQ, −0.5 per wrong answer).
import { escapeHtml } from '../lib/html.js';
import { GENERATORS, INF, fmt, graphLayout, parseCell, rng } from './gen.js';
import { LESSONS } from './data/lessons.js';
import { MCQ_ALGO } from './data/mcq-algo.js';
import { MCQ_DS } from './data/mcq-ds.js';
import { AVLQ, RECTREE, THETA } from './data/written.js';

export const TOPICS = {
  ds: [['complexity', 'Complexity'], ['vector', 'vector'], ['setmap', 'set / map'], ['stack', 'stack'], ['queue', 'queue'], ['list', 'linked list'], ['tree', 'binary tree'], ['bst', 'BST'], ['avl', 'AVL'], ['heap', 'heap / priority queue'], ['hash', 'hash table']],
  algo: [['analysis', 'วิเคราะห์ / recurrence'], ['brute', 'brute force'], ['sort', 'sorting'], ['dnc', 'divide & conquer'], ['dp', 'dynamic programming'], ['greedy', 'greedy'], ['graph', 'graph / BFS / DFS'], ['mst', 'MST'], ['sp', 'shortest path']],
};
const TOPIC_NAME = Object.fromEntries([...TOPICS.ds, ...TOPICS.algo]);
export const ALL_MCQ = [...MCQ_DS, ...MCQ_ALGO];

export const DRILLS = [
  ['theta', 'Θ ของโค้ด', 'วิเคราะห์เวลาทำงานของโค้ดในรูป Θ (ข้อ 1 ของ Part I)'],
  ['rectree', 'Recursion tree', 'นับจำนวน call / ใบ / ความลึก แล้วดูต้นไม้ที่ถูกต้อง'],
  ['bellman-ford', 'ตาราง Bellman-Ford', 'เติม D(a, v) = ระยะสั้นสุดที่ใช้ไม่เกิน a เส้น (สุ่มกราฟใหม่ได้ไม่จำกัด)'],
  ['dijkstra', 'Dijkstra', 'ลำดับการหยิบปมและระยะสุดท้าย'],
  ['avl', 'AVL insertion', 'ใส่ข้อมูลทีละตัวแล้วหา preorder ของต้นสุดท้าย พร้อมการหมุนแต่ละครั้ง'],
  ['avlq', 'AVL / BST / heap (เขียนตอบ)', 'นับจำนวนต้น ความสูง และวาดต้นไม้'],
  ['heap', 'Binary heap', 'array ของ heap หลัง push และ pop'],
  ['knapsack', 'ตาราง 0/1 knapsack', 'เติมตาราง DP ทีละช่อง'],
  ['lcs', 'ตาราง LCS', 'เติมตาราง DP ทีละช่อง'],
];

const COLORS = { green: 'green', red: 'red', amber: 'amber', blue: 'blue', purple: 'purple', teal: 'teal', gray: 'gray' };
const store = {
  get(key, fallback) { try { const v = JSON.parse(localStorage.getItem(`paper-${key}`)); return v ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`paper-${key}`, JSON.stringify(value)); } catch { /* storage unavailable */ } },
};

// ---------- small render helpers ----------

// Escape, then turn `code` into <code> and allow <b>…</b> written by the content authors.
export function rich(text) {
  return escapeHtml(String(text ?? ''))
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/&lt;(\/?)b&gt;/g, '<$1b>')
    .replace(/\n/g, '<br>');
}
const codeBlock = (code) => (code ? `<pre class="paper-code" translate="no"><code>${escapeHtml(code)}</code></pre>` : '');
const shuffle = (r, list) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const newSeed = () => Math.floor(Math.random() * 2 ** 31) + 1;
const LETTERS = ['ก', 'ข', 'ค', 'ง', 'จ', 'ฉ'];

function blockMarkup([type, value]) {
  if (type === 'h') return `<h3 class="pl-h">${rich(value)}</h3>`;
  if (type === 'p') return `<p class="pl-p">${rich(value)}</p>`;
  if (type === 'code') return codeBlock(value);
  if (type === 'note') return `<div class="pl-note">${rich(value)}</div>`;
  if (type === 'table') {
    // Wide, wordy tables turn into stacked cards on phones; short numeric ones stay tables.
    const chars = value.rows.reduce((n, row) => n + row.join('').length, 0) / Math.max(1, value.rows.length);
    const stack = value.head.length >= 3 && chars > 40;
    return `<div class="pl-table-wrap"><table class="pl-table${stack ? ' stack' : ''}"><thead><tr>${value.head.map((h) => `<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${value.rows.map((row) => `<tr>${row.map((c, i) => `<td data-h="${escapeHtml(String(value.head[i] ?? ''))}">${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  if (type === 'cards') return `<div class="pl-cards">${value.map(([title, text, color]) => `<div class="pl-card ${COLORS[color] || 'blue'}"><strong>${rich(title)}</strong><span>${rich(text)}</span></div>`).join('')}</div>`;
  if (type === 'flow') return `<div class="pl-flow">${value.map((step, i) => `<div class="pl-flow-step"><b>${i + 1}</b>${rich(step)}</div>`).join('<span class="pl-arrow" aria-hidden="true">→</span>')}</div>`;
  if (type === 'steps') return `<div class="pl-steps" data-steps>${`<p class="pl-steps-title">${rich(value.t)}</p>`}<div class="pl-step-tabs">${value.i.map(([title], i) => `<button type="button" data-step="${i}" aria-pressed="${i === 0}"><b>${i + 1}</b>${rich(title)}</button>`).join('')}</div>${value.i.map(([title, text], i) => `<div class="pl-step-body" data-body="${i}" ${i ? 'hidden' : ''}><strong>ขั้นที่ ${i + 1}: ${rich(title)}</strong><p>${rich(text)}</p></div>`).join('')}</div>`;
  return '';
}

// Binary/n-ary tree {v, c:[...]} → SVG. Children that are null keep their slot (left/right).
export function treeSvg(tree, { width = 0 } = {}) {
  if (!tree) return '';
  const nodes = [];
  const edges = [];
  let x = 0;
  const place = (t, depth) => {
    if (!t) return null;
    const kids = t.c || [];
    const binary = kids.length === 2 && kids.some((k) => k === null);
    let pos;
    if (!kids.length || kids.every((k) => !k)) { pos = x; x += 1; } else {
      const xs = [];
      kids.forEach((k, i) => {
        if (k) xs.push(place(k, depth + 1));
        else if (binary) { if (i === 0) x += 0.5; else x += 0.5; xs.push(null); }
      });
      const real = xs.filter((v) => v !== null);
      pos = binary && real.length === 1 ? (xs[0] === null ? real[0] - 0.5 : real[0] + 0.5) : (real[0] + real[real.length - 1]) / 2;
      kids.forEach((k, i) => { if (k && xs[i] !== null) edges.push([pos, depth, xs[i], depth + 1]); });
    }
    nodes.push([pos, depth, t.v]);
    return pos;
  };
  place(tree, 0);
  const maxX = Math.max(...nodes.map((n) => n[0]));
  const maxD = Math.max(...nodes.map((n) => n[1]));
  const W = Math.max(width, (maxX + 1) * 44 + 20);
  const H = (maxD + 1) * 62 + 16;
  const px = (v) => 32 + v * ((W - 64) / Math.max(maxX, 1));
  const py = (d) => 26 + d * 62;
  return `<svg class="paper-tree" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="tree">${edges.map(([x1, d1, x2, d2]) => `<line x1="${px(x1)}" y1="${py(d1)}" x2="${px(x2)}" y2="${py(d2)}"/>`).join('')}${nodes.map(([nx, d, v]) => `<g><circle cx="${px(nx)}" cy="${py(d)}" r="16"/><text x="${px(nx)}" y="${py(d) + 5}">${escapeHtml(v)}</text></g>`).join('')}</svg>`;
}

export function graphSvg(problem) {
  const pos = graphLayout(problem.names.length);
  const taken = pos.map((p) => ({ x: p.x, y: p.y, r: 24 }));
  // Each weight label tries spots along its edge and takes the first one clear of nodes and other labels.
  const labelAt = (x1, y1, x2, y2, ux, uy) => {
    let best = null;
    for (const t of [0.35, 0.5, 0.25, 0.62, 0.42, 0.72]) {
      for (const side of [1, -1]) {
        const x = x1 + (x2 - x1) * t - uy * 10 * side; const y = y1 + (y2 - y1) * t + ux * 10 * side;
        const gap = Math.min(...taken.map((o) => Math.hypot(o.x - x, o.y - y) - o.r));
        if (!best || gap > best.gap) best = { x, y, gap };
        if (gap >= 14) { taken.push({ x, y, r: 6 }); return { x, y }; }
      }
    }
    taken.push({ x: best.x, y: best.y, r: 6 });
    return best;
  };
  const arrow = (e) => {
    const a = pos[e.u]; const b = pos[e.v];
    const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy);
    const ux = dx / len; const uy = dy / len;
    const x1 = a.x + ux * 19; const y1 = a.y + uy * 19; const x2 = b.x - ux * 21; const y2 = b.y - uy * 21;
    const m = labelAt(x1, y1, x2, y2, ux, uy);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" marker-end="url(#pa)"/><text class="w" x="${m.x.toFixed(1)}" y="${(m.y + 4).toFixed(1)}">${e.w}</text>`;
  };
  return `<svg class="paper-graph" viewBox="0 0 400 240" role="img" aria-label="graph"><defs><marker id="pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z"/></marker></defs>${problem.edges.map(arrow).join('')}${problem.names.map((n, i) => `<g><circle cx="${pos[i].x}" cy="${pos[i].y}" r="18"/><text x="${pos[i].x}" y="${pos[i].y + 5}">${n}</text></g>`).join('')}</svg>`;
}

// ---------- page frame ----------

const crumbs = (items) => `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#/paper">ข้อสอบ Paper</a>${items.map(([label, href]) => `<span>/</span>${href ? `<a href="${href}">${escapeHtml(label)}</a>` : `<strong>${escapeHtml(label)}</strong>`}`).join('')}</nav>`;
const frame = (path, items, body) => `<div class="paper-view view-enter"><div class="terminal-label"><span>~/cedt/data_algo/paper${path}</span><span>paper.exe</span></div>${crumbs(items)}${body}</div>`;

export function paperTitle(route) {
  return { lessons: 'บทเรียน', mcq: 'คลังข้อสอบปรนัย', drill: 'ฝึก Part I', mock: 'ข้อสอบจำลอง' }[route.section] || 'ข้อสอบ Paper';
}

export function paperMarkup(route) {
  const s = route.section;
  if (s === 'lessons') return lessonMarkup(route.arg || LESSONS[0]?.key);
  if (s === 'mcq') return frame('/mcq', [['คลังข้อสอบปรนัย']], '<div id="paper-app"></div>');
  if (s === 'drill' && route.arg) {
    const d = DRILLS.find(([k]) => k === route.arg);
    return frame(`/drill/${route.arg}`, [['ฝึก Part I', '#/paper/drill'], [d ? d[1] : route.arg]], '<div id="paper-app"></div>');
  }
  if (s === 'drill') return frame('/drill', [['ฝึก Part I']], `<h1 class="paper-title">ฝึก Part I (เขียนตอบ)</h1><p class="paper-sub">โจทย์ตาราง กราฟ และต้นไม้สุ่มใหม่ได้ไม่จำกัด พร้อมตรวจคำตอบทีละช่อง</p><div class="paper-grid">${DRILLS.map(([k, title, copy]) => `<a class="paper-tile" href="#/paper/drill/${k}"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(copy)}</span></a>`).join('')}</div>`);
  if (s === 'mock') return frame('/mock', [['ข้อสอบจำลอง']], '<div id="paper-app"></div>');
  return homeMarkup();
}

function homeMarkup() {
  const count = (side) => ALL_MCQ.filter((q) => q.side === side).length;
  const from2023 = ALL_MCQ.filter((q) => q.source === '2023').length;
  const lessonList = (side) => LESSONS.filter((l) => l.side === side).map((l) => `<a class="paper-chip" href="#/paper/lessons/${l.key}">${escapeHtml(l.title)}</a>`).join('');
  return frame('', [], `<h1 class="paper-title">เตรียมสอบ Final แบบ Paper</h1>
    <p class="paper-sub">รูปแบบตามข้อสอบ Final 2023: Part I เขียนตอบ (Θ ของโค้ด, AVL, recursion tree, ตาราง Bellman-Ford) และ Part II ปรนัย 70 ข้อ (Data Structure 35 + Algorithm 35) ตอบถูก +1 ผิด −0.5 ไม่ตอบ 0</p>
    <div class="paper-grid four">
      <a class="paper-tile hot" href="#/paper/mock"><strong>ข้อสอบจำลองเต็มฉบับ</strong><span>Part I + 70 ข้อ คิดคะแนน −0.5 แบบจริง</span></a>
      <a class="paper-tile" href="#/paper/mcq"><strong>คลังข้อสอบปรนัย</strong><span>${ALL_MCQ.length} ข้อ (Data ${count('ds')} · Algo ${count('algo')} · จากข้อสอบ 2023 ${from2023} ข้อ)</span></a>
      <a class="paper-tile" href="#/paper/drill"><strong>ฝึก Part I</strong><span>${DRILLS.length} แบบฝึก ตาราง/กราฟ/ต้นไม้ สุ่มโจทย์ใหม่ได้</span></a>
      <a class="paper-tile" href="#/paper/lessons/${LESSONS[0]?.key || ''}"><strong>บทเรียนสรุป</strong><span>${LESSONS.length} หัวข้อ เน้นสิ่งที่ข้อสอบ paper ถาม</span></a>
    </div>
    <section class="paper-section"><h2>บทเรียน · Data Structure</h2><div class="paper-chips">${lessonList('ds')}</div></section>
    <section class="paper-section"><h2>บทเรียน · Algorithm</h2><div class="paper-chips">${lessonList('algo')}</div></section>`);
}

function lessonMarkup(key) {
  const lesson = LESSONS.find((l) => l.key === key);
  if (!lesson) return frame('/lessons', [['บทเรียน']], '<p>ไม่พบบทเรียนนี้</p>');
  const sideList = LESSONS.filter((l) => l.side === lesson.side);
  const i = sideList.indexOf(lesson);
  const count = ALL_MCQ.filter((q) => q.topic === key).length;
  return frame(`/lessons/${key}`, [['บทเรียน'], [lesson.title]], `<div class="paper-lesson">
    <div class="paper-chips">${LESSONS.map((l) => `<a class="paper-chip${l.key === key ? ' on' : ''}" href="#/paper/lessons/${l.key}">${escapeHtml(l.title)}</a>`).join('')}</div>
    <h1 class="paper-title">${escapeHtml(lesson.title)}</h1><p class="paper-sub">${rich(lesson.intro)}</p>
    ${lesson.links?.length ? `<p class="paper-links">ดูภาพเคลื่อนไหว: ${lesson.links.map(([label, href]) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`).join(' · ')}</p>` : ''}
    ${lesson.blocks.map(blockMarkup).join('')}
    ${lesson.tips?.length ? `<div class="pl-tips"><strong>ข้อสอบชอบถาม</strong><ul>${lesson.tips.map((tip) => `<li>${rich(tip)}</li>`).join('')}</ul></div>` : ''}
    <div class="paper-actions"><a class="paper-btn primary" href="#/paper/mcq?topic=${key}">ฝึกข้อสอบหัวข้อนี้ (${count} ข้อ)</a>${sideList[i + 1] ? `<a class="paper-btn" href="#/paper/lessons/${sideList[i + 1].key}">บทถัดไป: ${escapeHtml(sideList[i + 1].title)} →</a>` : ''}</div>
  </div>`);
}

// ---------- mount (interactive parts) ----------

export function mountPaper(route, main) {
  main.querySelectorAll('[data-steps]').forEach(bindSteps);
  const host = main.querySelector('#paper-app');
  if (!host) return;
  if (route.section === 'mcq') mountMcq(host, route);
  else if (route.section === 'drill') mountDrill(host, route.arg);
  else if (route.section === 'mock') mountMock(host);
}

function bindSteps(box) {
  box.querySelectorAll('[data-step]').forEach((button) => button.addEventListener('click', () => {
    box.querySelectorAll('[data-step]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    box.querySelectorAll('[data-body]').forEach((body) => { body.hidden = body.dataset.body !== button.dataset.step; });
  }));
}

// One multiple-choice question; shuffled options; instant (practice) or deferred (mock) reveal.
export function mcqMarkup(q, n, order) {
  return `<article class="pq" data-qid="${escapeHtml(q.id)}" data-n="${n}">
    <p class="pq-q"><b>${n}.</b> ${rich(q.q)} <span class="pq-tag">${escapeHtml(TOPIC_NAME[q.topic] || q.topic)}${q.source === '2023' ? ' · Final 2023' : ''}</span></p>
    ${codeBlock(q.code)}
    <div class="pq-opts">${order.map((j, k) => `<button type="button" class="pq-opt" data-j="${j}"><span>${LETTERS[k]}.</span> ${rich(q.o[j])}</button>`).join('')}</div>
    <div class="pq-why" hidden></div>
  </article>`;
}

function revealMcq(card, q, chosen) {
  card.querySelectorAll('.pq-opt').forEach((b) => {
    const j = Number(b.dataset.j);
    b.classList.toggle('ok', j === q.a);
    b.classList.toggle('bad', j === chosen && j !== q.a);
    b.disabled = true;
  });
  const why = card.querySelector('.pq-why');
  const state = chosen === null || chosen === undefined ? 'ไม่ได้ตอบ (0 คะแนน)' : chosen === q.a ? 'ถูกต้อง (+1)' : 'ยังไม่ถูก (−0.5)';
  why.innerHTML = `<p class="pq-state ${chosen === q.a ? 'ok' : 'bad'}">${state}</p>${q.recap?.length ? `<div class="pq-recap"><strong>ทวนเนื้อหาของข้อนี้</strong><ul>${q.recap.map((r) => `<li>${rich(r)}</li>`).join('')}</ul></div>` : ''}<p class="pq-reason"><strong>เหตุผล:</strong> ${rich(q.why)}</p>`;
  why.hidden = false;
}

function mountMcq(host, route) {
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  const selected = new Set(params.get('topic') ? [params.get('topic')] : store.get('mcq-topics', []));
  const chips = (side, label) => `<div class="paper-chip-row"><span>${label}</span>${TOPICS[side].map(([k, name]) => `<button type="button" class="paper-chip${selected.has(k) ? ' on' : ''}" data-topic="${k}">${escapeHtml(name)} <small>${ALL_MCQ.filter((q) => q.topic === k).length}</small></button>`).join('')}</div>`;
  host.innerHTML = `<h1 class="paper-title">คลังข้อสอบปรนัย</h1><p class="paper-sub">เลือกหัวข้อ (ไม่เลือก = ทุกหัวข้อ) แล้วกดเริ่ม ตอบแล้วเห็นเฉลยทันที คิดคะแนนแบบข้อสอบจริง (+1 / −0.5)</p>
    ${chips('ds', 'Data Structure')}${chips('algo', 'Algorithm')}
    <div class="paper-actions"><label>จำนวนข้อ <select id="pq-count"><option>10</option><option selected>20</option><option>35</option></select></label><label><input type="checkbox" id="pq-2023"> เฉพาะข้อสอบ Final 2023</label><button type="button" class="paper-btn primary" id="pq-start">เริ่มชุดใหม่</button></div>
    <div id="pq-list"></div><div class="paper-score" id="pq-score"></div>`;
  host.querySelectorAll('[data-topic]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.topic;
    if (selected.has(k)) selected.delete(k); else selected.add(k);
    b.classList.toggle('on');
    store.set('mcq-topics', [...selected]);
  }));
  const start = () => {
    const r = rng(newSeed());
    const only2023 = host.querySelector('#pq-2023').checked;
    let pool = ALL_MCQ.filter((q) => (!selected.size || selected.has(q.topic)) && (!only2023 || q.source === '2023'));
    const seen = store.get('mcq-seen', {});
    const fresh = pool.filter((q) => !seen[q.id]);
    if (fresh.length >= Number(host.querySelector('#pq-count').value)) pool = fresh;
    const set = shuffle(r, pool).slice(0, Number(host.querySelector('#pq-count').value));
    set.forEach((q) => { seen[q.id] = 1; });
    store.set('mcq-seen', seen);
    const list = host.querySelector('#pq-list');
    list.innerHTML = set.map((q, i) => mcqMarkup(q, i + 1, shuffle(r, [0, 1, 2, 3]))).join('') || '<p>ไม่มีข้อในหัวข้อที่เลือก</p>';
    let score = 0; let answered = 0;
    const update = () => { host.querySelector('#pq-score').textContent = `ตอบแล้ว ${answered}/${set.length} · คะแนน ${score} (ถูก +1 ผิด −0.5)`; };
    update();
    list.querySelectorAll('.pq').forEach((card) => {
      const q = ALL_MCQ.find((x) => x.id === card.dataset.qid);
      card.querySelectorAll('.pq-opt').forEach((b) => b.addEventListener('click', () => {
        const j = Number(b.dataset.j);
        answered += 1; score += j === q.a ? 1 : -0.5;
        revealMcq(card, q, j);
        update();
      }));
    });
    list.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  host.querySelector('#pq-start').addEventListener('click', start);
  if (params.get('topic')) start();
}

// ---------- Part I drills ----------

function tableInputs(head, rowLabels, values, { given = () => false } = {}) {
  return `<div class="pl-table-wrap"><table class="pt-grid"><thead><tr><th></th>${head.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${values.map((row, i) => `<tr><th>${escapeHtml(rowLabels[i])}</th>${row.map((v, j) => (given(i, j) ? `<td class="given">${escapeHtml(fmt(v))}</td>` : `<td><input data-i="${i}" data-j="${j}" inputmode="text" aria-label="${escapeHtml(rowLabels[i])} ${escapeHtml(head[j])}"></td>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function checkTable(host, values) {
  let ok = 0; let total = 0;
  host.querySelectorAll('.pt-grid input').forEach((input) => {
    const want = values[Number(input.dataset.i)][Number(input.dataset.j)];
    const got = parseCell(input.value);
    total += 1;
    const right = got === want;
    if (right) ok += 1;
    input.classList.toggle('ok', right);
    input.classList.toggle('bad', !right);
    input.title = right ? '' : `คำตอบ: ${fmt(want)}`;
  });
  return { ok, total };
}

function fillTable(host, values) {
  host.querySelectorAll('.pt-grid input').forEach((input) => {
    input.value = fmt(values[Number(input.dataset.i)][Number(input.dataset.j)]);
  });
}

const drillHead = (title, copy) => `<h1 class="paper-title">${escapeHtml(title)}</h1><p class="paper-sub">${rich(copy)}</p>`;

function mountDrill(host, kind) {
  const meta = DRILLS.find(([k]) => k === kind);
  if (!meta) { host.innerHTML = '<p>ไม่พบแบบฝึกนี้</p>'; return; }
  const render = () => {
    if (kind === 'theta') return drillTheta(host, meta);
    if (kind === 'rectree') return drillRecTree(host, meta);
    if (kind === 'avlq') return drillAvlq(host, meta);
    return drillGenerated(host, meta, kind);
  };
  render();
}

function drillTheta(host, meta) {
  const r = rng(newSeed());
  const set = shuffle(r, THETA).slice(0, 5);
  host.innerHTML = `${drillHead(meta[1], 'ชุดละ 5 ข้อเหมือนข้อ 1 ของข้อสอบ เลือก Θ ที่ถูกต้อง')}<div class="paper-actions"><button type="button" class="paper-btn" id="pt-new">สุ่มชุดใหม่</button></div>${set.map((item, i) => {
    const opts = shuffle(r, item.choices.includes(item.answer) ? item.choices : [item.answer, ...item.choices]);
    return `<article class="pq" data-k="${i}">${codeBlock(item.code)}<p class="pq-q"><b>method${i + 1}</b> ใช้เวลาเป็น Θ( ? )${item.ask ? ` <small>${rich(item.ask)}</small>` : ''}</p><div class="pq-opts inline">${opts.map((o) => `<button type="button" class="pq-opt" data-v="${escapeHtml(o)}">${escapeHtml(o)}</button>`).join('')}</div><div class="pq-why" hidden><p class="pq-reason"><strong>เฉลย ${escapeHtml(item.answer)}:</strong> ${rich(item.why)}</p></div></article>`;
  }).join('')}`;
  host.querySelector('#pt-new').addEventListener('click', () => drillTheta(host, meta));
  host.querySelectorAll('.pq').forEach((card) => {
    const item = set[Number(card.dataset.k)];
    card.querySelectorAll('.pq-opt').forEach((b) => b.addEventListener('click', () => {
      card.querySelectorAll('.pq-opt').forEach((x) => { x.disabled = true; x.classList.toggle('ok', x.dataset.v === item.answer); x.classList.toggle('bad', x === b && x.dataset.v !== item.answer); });
      card.querySelector('.pq-why').hidden = false;
    }));
  });
}

function drillRecTree(host, meta, index) {
  const i = index ?? Math.floor(Math.random() * RECTREE.length);
  const item = RECTREE[i];
  host.innerHTML = `${drillHead(meta[1], `จากโค้ดด้านล่าง เมื่อเรียก <code>${escapeHtml(item.call)}</code> ให้วาด recursion tree ในกระดาษก่อน แล้วกรอกตัวเลขเพื่อตรวจ`)}
    ${codeBlock(item.code)}
    <div class="pt-form"><label>จำนวน call ทั้งหมด (รวมรากด้วย) <input id="rt-calls" inputmode="numeric"></label><label>จำนวนใบ (call ที่ไม่เรียกต่อ) <input id="rt-leaves" inputmode="numeric"></label><label>ความลึกสูงสุด (ราก = 0) <input id="rt-depth" inputmode="numeric"></label></div>
    <div class="paper-actions"><button type="button" class="paper-btn primary" id="rt-check">ตรวจ</button><button type="button" class="paper-btn" id="rt-show">ดูต้นไม้เฉลย</button><button type="button" class="paper-btn" id="rt-next">ข้อถัดไป</button></div>
    <div id="rt-result"></div>`;
  const result = host.querySelector('#rt-result');
  const show = () => { result.innerHTML += `<div class="pt-tree">${treeSvg(item.tree)}</div><p class="pq-reason">${rich(item.why)}</p>`; host.querySelector('#rt-show').disabled = true; };
  host.querySelector('#rt-check').addEventListener('click', () => {
    const rows = [['calls', item.calls], ['leaves', item.leaves], ['depth', item.depth]].map(([k, want]) => {
      const input = host.querySelector(`#rt-${k}`);
      const right = Number(input.value) === want;
      input.classList.toggle('ok', right); input.classList.toggle('bad', !right);
      return right;
    });
    result.innerHTML = `<p class="pq-state ${rows.every(Boolean) ? 'ok' : 'bad'}">${rows.filter(Boolean).length}/3 ถูก · เฉลย: ${item.calls} call · ${item.leaves} ใบ · ลึก ${item.depth}</p>`;
    show();
  });
  host.querySelector('#rt-show').addEventListener('click', show);
  host.querySelector('#rt-next').addEventListener('click', () => drillRecTree(host, meta, (i + 1) % RECTREE.length));
}

function drillAvlq(host, meta, index) {
  const i = index ?? 0;
  const item = AVLQ[i];
  host.innerHTML = `${drillHead(meta[1], `ข้อ ${i + 1} / ${AVLQ.length} คิดคำตอบในกระดาษก่อน แล้วกดดูเฉลย`)}
    <article class="pq"><p class="pq-q">${rich(item.q)}</p><div class="paper-actions"><button type="button" class="paper-btn primary" id="aq-show">ดูเฉลย</button><button type="button" class="paper-btn" id="aq-prev" ${i ? '' : 'disabled'}>← ข้อก่อน</button><button type="button" class="paper-btn" id="aq-next">ข้อถัดไป →</button></div><div class="pq-why" hidden><p class="pq-state ok">เฉลย: ${rich(item.answer)}</p><p class="pq-reason">${rich(item.why)}</p>${item.trees?.length ? `<div class="pt-trees">${item.trees.map((t, k) => `<figure>${treeSvg(t)}<figcaption>ต้นที่ ${k + 1}</figcaption></figure>`).join('')}</div>` : ''}</div></article>`;
  host.querySelector('#aq-show').addEventListener('click', () => { host.querySelector('.pq-why').hidden = false; });
  host.querySelector('#aq-prev').addEventListener('click', () => drillAvlq(host, meta, Math.max(0, i - 1)));
  host.querySelector('#aq-next').addEventListener('click', () => drillAvlq(host, meta, (i + 1) % AVLQ.length));
}

// Generated problems: Bellman-Ford, Dijkstra, heap, AVL insertion, knapsack, LCS.
export function generatedMarkup(p) {
  if (p.kind === 'bellman-ford') {
    return `<p class="pl-p">หา shortest path จากปม S ด้วย Bellman-Ford ให้ D(a, b) คือระยะทางสั้นสุดจาก S ไป b ที่ใช้เส้นเชื่อม <b>ไม่เกิน a เส้น</b> เติมตาราง (พิมพ์ ∞ หรือ inf ได้)</p>
      <div class="pt-graph">${graphSvg(p)}</div>${tableInputs(p.names, p.rows.map((_, i) => String(i)), p.rows, { given: (i) => i === 0 })}`;
  }
  if (p.kind === 'dijkstra') {
    return `<p class="pl-p">ใช้ Dijkstra จากปม S (น้ำหนักทุกเส้นไม่ติดลบ) ตอบลำดับที่ปมถูกหยิบออกจาก priority queue และระยะสุดท้ายของแต่ละปม</p>
      <div class="pt-graph">${graphSvg(p)}</div>
      <div class="pt-form"><label>ลำดับการหยิบปม (เช่น ${p.names.slice(0, 3).join(' ')} …) <input id="dj-order"></label></div>
      ${tableInputs(p.names, ['ระยะสุดท้าย'], [p.steps[p.steps.length - 1].dist])}`;
  }
  if (p.kind === 'heap') {
    return `<p class="pl-p">เริ่มจาก ${p.type}-heap ว่าง ใส่ข้อมูลตามลำดับ <code>${p.values.join(', ')}</code> (push ทีละตัวด้วย fixUp) จากนั้นเรียก pop ${p.pops} ครั้ง (fixDown) เขียนเนื้อหาของ array ทั้งสองช่วง (คั่นด้วยเว้นวรรคหรือจุลภาค)</p>
      <div class="pt-form"><label>array หลัง push ครบ <input id="hp-a"></label><label>array หลัง pop ${p.pops} ครั้ง <input id="hp-b"></label></div>`;
  }
  if (p.kind === 'avl') {
    return `<p class="pl-p">ใส่ข้อมูล <code>${p.values.join(', ')}</code> ลงใน AVL tree ว่างตามลำดับ ข้อใดคือ preorder ของต้นไม้สุดท้าย</p>
      <div class="pq-opts" id="avl-opts">${p.options.map((o, k) => `<button type="button" class="pq-opt" data-k="${k}"><span>${LETTERS[k]}.</span> <code>${o}</code></button>`).join('')}</div>`;
  }
  if (p.kind === 'knapsack') {
    return `<p class="pl-p">0/1 knapsack ความจุ W = ${p.W} ของ: ${p.items.map((it, i) => `ชิ้นที่ ${i + 1} (w=${it.w}, v=${it.v})`).join(', ')}<br>เติมตาราง dp[i][c] = มูลค่าสูงสุดเมื่อพิจารณาของ i ชิ้นแรกและความจุ c</p>
      ${tableInputs(Array.from({ length: p.W + 1 }, (_, c) => `c=${c}`), p.dp.map((_, i) => `i=${i}`), p.dp, { given: (i) => i === 0 })}`;
  }
  if (p.kind === 'lcs') {
    return `<p class="pl-p">หาความยาว LCS ของ <code>${p.a}</code> กับ <code>${p.b}</code> เติมตาราง L[i][j] = ความยาว LCS ของ ${p.a} ตัวแรก i ตัว กับ ${p.b} ตัวแรก j ตัว</p>
      ${tableInputs(['−', ...p.b.split('')], ['−', ...p.a.split('')], p.dp, { given: (i, j) => i === 0 || j === 0 })}`;
  }
  return '';
}

const parseList = (text) => String(text || '').split(/[\s,]+/).filter(Boolean).map(Number);

export function checkGenerated(host, p) {
  if (p.kind === 'bellman-ford') {
    const { ok, total } = checkTable(host, p.rows);
    return { ok, total, html: `<p class="pq-reason">หลัก: D(a, v) = min( D(a−1, v), min<sub>u</sub> D(a−1, u) + w(u, v) ) ใช้ค่าจาก<b>แถวก่อนหน้าเท่านั้น</b> แถวสุดท้าย (a = |V|−1) คือระยะสั้นสุดจริงเมื่อไม่มีวงจรลบ</p>` };
  }
  if (p.kind === 'dijkstra') {
    const input = host.querySelector('#dj-order');
    const want = p.order.map((i) => p.names[i]).join(' ');
    const got = String(input.value).toUpperCase().replace(/[^A-Z]/g, '').split('').join(' ');
    const right = got === want;
    input.classList.toggle('ok', right); input.classList.toggle('bad', !right);
    const final = p.steps[p.steps.length - 1].dist;
    const t = checkTable(host, [final]);
    const trace = p.steps.map((s, k) => `<tr><td>${k + 1}</td><td>${p.names[s.picked]}</td>${s.dist.map((d) => `<td>${fmt(d)}</td>`).join('')}</tr>`).join('');
    return { ok: t.ok + (right ? 1 : 0), total: t.total + 1, html: `<p class="pq-reason">ลำดับที่ถูก: <b>${want}</b></p><div class="pl-table-wrap"><table class="pl-table"><thead><tr><th>รอบ</th><th>หยิบ</th>${p.names.map((n) => `<th>${n}</th>`).join('')}</tr></thead><tbody>${trace}</tbody></table></div>` };
  }
  if (p.kind === 'heap') {
    const a = host.querySelector('#hp-a'); const b = host.querySelector('#hp-b');
    const ra = parseList(a.value).join() === p.afterInsert.join();
    const rb = parseList(b.value).join() === p.afterPop.join();
    a.classList.toggle('ok', ra); a.classList.toggle('bad', !ra); b.classList.toggle('ok', rb); b.classList.toggle('bad', !rb);
    return { ok: (ra ? 1 : 0) + (rb ? 1 : 0), total: 2, html: `<p class="pq-reason">หลัง push: <code>${p.afterInsert.join(' ')}</code><br>หลัง pop ${p.pops} ครั้ง: <code>${p.afterPop.join(' ')}</code><br>ลูกของช่อง i อยู่ที่ 2i+1 และ 2i+2 · พ่ออยู่ที่ (i−1)/2</p>` };
  }
  if (p.kind === 'avl') {
    const chosen = host.querySelector('#avl-opts .pq-opt.picked');
    const k = chosen ? Number(chosen.dataset.k) : -1;
    host.querySelectorAll('#avl-opts .pq-opt').forEach((b) => { const j = Number(b.dataset.k); b.classList.toggle('ok', j === p.a); b.classList.toggle('bad', j === k && j !== p.a); });
    const steps = p.steps.map((s) => `<li>ใส่ ${s.v}${s.rotations.length ? ` → <b>${escapeHtml(s.rotations.join(', '))}</b>` : ''}</li>`).join('');
    return { ok: k === p.a ? 1 : 0, total: 1, html: `<ol class="pt-steps">${steps}</ol><div class="pt-tree">${treeSvg(p.tree)}</div>` };
  }
  if (p.kind === 'knapsack' || p.kind === 'lcs') {
    const values = p.dp;
    const { ok, total } = checkTable(host, values);
    const note = p.kind === 'knapsack'
      ? 'dp[i][c] = max( dp[i−1][c], dp[i−1][c−w<sub>i</sub>] + v<sub>i</sub> ) ถ้า w<sub>i</sub> ≤ c'
      : 'ถ้าตัวอักษรเท่ากัน L[i][j] = L[i−1][j−1] + 1 ไม่งั้น max( L[i−1][j], L[i][j−1] )';
    return { ok, total, html: `<p class="pq-reason">${note}</p>` };
  }
  return { ok: 0, total: 0, html: '' };
}

function drillGenerated(host, meta, kind, seed = newSeed()) {
  const p = GENERATORS[kind](seed);
  host.innerHTML = `${drillHead(meta[1], meta[2])}<div class="paper-actions"><button type="button" class="paper-btn" id="pg-new">สุ่มโจทย์ใหม่</button></div>
    <article class="pq">${generatedMarkup(p)}<div class="paper-actions"><button type="button" class="paper-btn primary" id="pg-check">ตรวจคำตอบ</button><button type="button" class="paper-btn" id="pg-fill">เฉลยทั้งหมด</button></div><div id="pg-result"></div></article>`;
  host.querySelectorAll('#avl-opts .pq-opt').forEach((b) => b.addEventListener('click', () => {
    host.querySelectorAll('#avl-opts .pq-opt').forEach((x) => x.classList.toggle('picked', x === b));
  }));
  host.querySelector('#pg-new').addEventListener('click', () => drillGenerated(host, meta, kind));
  const result = host.querySelector('#pg-result');
  host.querySelector('#pg-check').addEventListener('click', () => {
    const r = checkGenerated(host, p);
    result.innerHTML = `<p class="pq-state ${r.ok === r.total ? 'ok' : 'bad'}">ถูก ${r.ok} / ${r.total}${r.ok === r.total ? ' เยี่ยม!' : ' (ช่องสีแดงคือที่ผิด เอาเมาส์ชี้หรือกดเฉลยเพื่อดูค่าที่ถูก)'}</p>${r.html}`;
  });
  host.querySelector('#pg-fill').addEventListener('click', () => {
    if (p.kind === 'bellman-ford') fillTable(host, p.rows);
    if (p.kind === 'knapsack' || p.kind === 'lcs') fillTable(host, p.dp);
    if (p.kind === 'dijkstra') { fillTable(host, [p.steps[p.steps.length - 1].dist]); host.querySelector('#dj-order').value = p.order.map((i) => p.names[i]).join(' '); }
    if (p.kind === 'heap') { host.querySelector('#hp-a').value = p.afterInsert.join(' '); host.querySelector('#hp-b').value = p.afterPop.join(' '); }
    if (p.kind === 'avl') host.querySelectorAll('#avl-opts .pq-opt').forEach((x) => x.classList.toggle('picked', Number(x.dataset.k) === p.a));
    host.querySelector('#pg-check').click();
  });
}

// ---------- full mock paper ----------

export function buildMock(seed) {
  const r = rng(seed);
  const pickByTopic = (bank, sideTopics, total) => {
    const per = Math.floor(total / sideTopics.length);
    const out = [];
    for (const [k] of sideTopics) out.push(...shuffle(r, bank.filter((q) => q.topic === k)).slice(0, per));
    const rest = shuffle(r, bank.filter((q) => !out.includes(q)));
    while (out.length < total && rest.length) out.push(rest.pop());
    return shuffle(r, out).slice(0, total);
  };
  const ds = pickByTopic(MCQ_DS, TOPICS.ds, 35);
  const al = pickByTopic(MCQ_ALGO, TOPICS.algo, 35);
  return {
    seed,
    theta: shuffle(r, THETA.map((_, i) => i)).slice(0, 5),
    avl: Math.floor(r() * 1e9) + 1,
    rectree: Math.floor(r() * RECTREE.length),
    bf: Math.floor(r() * 1e9) + 1,
    mcq: [...ds, ...al].map((q) => ({ id: q.id, order: shuffle(r, [0, 1, 2, 3]) })),
  };
}

export function scoreMcq(answers, questions) {
  let raw = 0;
  for (const q of questions) {
    const a = answers[q.id];
    if (a === undefined || a === null) continue;
    raw += a === q.a ? 1 : -0.5;
  }
  return { raw, final: Math.max(0, raw) };
}

function mountMock(host) {
  let mock = store.get('mock', null);
  const valid = mock && mock.mcq?.every((m) => ALL_MCQ.some((q) => q.id === m.id));
  if (!valid) mock = null;
  const begin = () => {
    mock = { ...buildMock(newSeed()), started: Date.now(), answers: {}, submitted: false };
    store.set('mock', mock);
    renderMock();
  };
  const renderMock = () => {
    const questions = mock.mcq.map((m) => ({ ...ALL_MCQ.find((q) => q.id === m.id), order: m.order }));
    const thetaItems = mock.theta.map((i) => THETA[i]);
    const avlP = GENERATORS.avl(mock.avl);
    const bfP = GENERATORS['bellman-ford'](mock.bf);
    const rt = RECTREE[mock.rectree];
    const r = rng(mock.seed + 7);
    host.innerHTML = `<h1 class="paper-title">ข้อสอบจำลอง Final (Paper)</h1>
      <p class="paper-sub">Part I เขียนตอบ 18 คะแนน · Part II ปรนัย 70 ข้อ (Data Structure 35 + Algorithm 35) ถูก +1 ผิด −0.5 ไม่ตอบ 0 ถ้ารวม Part II ติดลบนับเป็น 0 · เวลาจริง 5 ชั่วโมง ห้ามใช้เครื่องคิดเลข</p>
      <div class="paper-actions"><button type="button" class="paper-btn" id="mk-new">สุ่มชุดใหม่</button><span class="paper-timer" id="mk-timer"></span></div>
      <section class="paper-section"><h2>Part I</h2>
        <article class="pq" id="mk-q1"><p class="pq-q"><b>1.</b> (5 คะแนน) จงวิเคราะห์เวลาการทำงานของฟังก์ชันข้างล่างนี้ (ในรูปของ Θ ของ n)</p>${thetaItems.map((item, i) => {
          const opts = shuffle(r, item.choices.includes(item.answer) ? item.choices : [item.answer, ...item.choices]);
          return `<div class="mk-theta" data-i="${i}">${codeBlock(item.code)}<p class="pq-q">method${i + 1} ใช้เวลาเป็น Θ( ? )${item.ask ? ` <small>${rich(item.ask)}</small>` : ''}</p><div class="pq-opts inline">${opts.map((o) => `<button type="button" class="pq-opt" data-v="${escapeHtml(o)}">${escapeHtml(o)}</button>`).join('')}</div><div class="pq-why" hidden><p class="pq-reason"><strong>เฉลย ${escapeHtml(item.answer)}:</strong> ${rich(item.why)}</p></div></div>`;
        }).join('')}</article>
        <article class="pq" id="mk-q2"><p class="pq-q"><b>2.</b> (4 คะแนน)</p>${generatedMarkup(avlP)}<div class="pq-why" hidden></div></article>
        <article class="pq" id="mk-q3"><p class="pq-q"><b>3.</b> (4 คะแนน) จากส่วนของโปรแกรมต่อไปนี้ ให้วาด recursion tree เมื่อเรียก <code>${escapeHtml(rt.call)}</code> แล้วตอบจำนวน call ทั้งหมด (รวมราก)</p>${codeBlock(rt.code)}<div class="pt-form"><label>จำนวน call ทั้งหมด <input id="mk-rt" inputmode="numeric"></label></div><div class="pq-why" hidden></div></article>
        <article class="pq" id="mk-q4"><p class="pq-q"><b>4.</b> (5 คะแนน)</p>${generatedMarkup(bfP)}<div class="pq-why" hidden></div></article>
      </section>
      <section class="paper-section"><h2>Part II คำถามแบบตัวเลือก</h2><h3 class="pl-h">ส่วนวิชา Data Structure</h3>${questions.slice(0, 35).map((q, i) => mcqMarkup(q, `5.${i + 1}`, q.order)).join('')}<h3 class="pl-h">ส่วนวิชา Algorithm</h3>${questions.slice(35).map((q, i) => mcqMarkup(q, `5.${i + 36}`, q.order)).join('')}</section>
      <div class="paper-actions"><button type="button" class="paper-btn primary" id="mk-submit">ส่งข้อสอบและตรวจ</button></div>
      <div id="mk-result"></div>`;
    const newButton = host.querySelector('#mk-new');
    newButton.addEventListener('click', () => {
      // Starting over throws away the current answers, so ask for a second click first.
      if (mock.submitted || newButton.dataset.armed) { begin(); return; }
      newButton.dataset.armed = '1';
      newButton.textContent = 'กดอีกครั้งเพื่อทิ้งคำตอบและสุ่มชุดใหม่';
    });
    const part1Inputs = () => [...host.querySelectorAll('[id^=mk-q] input')];
    const part1Opts = () => [...host.querySelectorAll('[id^=mk-q] .pq-opt')];
    const savePart1 = () => {
      mock.part1 = { inputs: part1Inputs().map((i) => i.value), picks: part1Opts().flatMap((b, i) => (b.classList.contains('picked') ? [i] : [])) };
      store.set('mock', mock);
    };
    if (mock.part1) {
      part1Inputs().forEach((input, i) => { input.value = mock.part1.inputs[i] ?? ''; });
      const opts = part1Opts();
      mock.part1.picks.forEach((i) => opts[i]?.classList.add('picked'));
    }
    host.querySelectorAll('[id^=mk-q] input').forEach((input) => input.addEventListener('input', savePart1));
    const timer = host.querySelector('#mk-timer');
    const tick = () => { const m = Math.floor((Date.now() - mock.started) / 60000); timer.textContent = `เวลาที่ใช้ ${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} ชม. / 5:00`; };
    tick(); clearInterval(window.__paperTimer); window.__paperTimer = setInterval(() => { if (!document.body.contains(timer)) clearInterval(window.__paperTimer); else tick(); }, 30000);
    // Part I Q1 selections
    host.querySelectorAll('.mk-theta').forEach((box) => box.querySelectorAll('.pq-opt').forEach((b) => b.addEventListener('click', () => {
      if (mock.submitted) return;
      box.querySelectorAll('.pq-opt').forEach((x) => x.classList.toggle('picked', x === b));
      savePart1();
    })));
    host.querySelectorAll('#mk-q2 #avl-opts .pq-opt').forEach((b) => b.addEventListener('click', () => {
      if (mock.submitted) return;
      host.querySelectorAll('#mk-q2 #avl-opts .pq-opt').forEach((x) => x.classList.toggle('picked', x === b));
      savePart1();
    }));
    // Part II selections (deferred reveal)
    host.querySelectorAll('section .pq[data-qid]').forEach((card) => {
      const id = card.dataset.qid;
      if (mock.answers[id] !== undefined) card.querySelector(`.pq-opt[data-j="${mock.answers[id]}"]`)?.classList.add('picked');
      card.querySelectorAll('.pq-opt').forEach((b) => b.addEventListener('click', () => {
        if (mock.submitted) return;
        const j = Number(b.dataset.j);
        if (mock.answers[id] === j) { delete mock.answers[id]; b.classList.remove('picked'); } else {
          mock.answers[id] = j;
          card.querySelectorAll('.pq-opt').forEach((x) => x.classList.toggle('picked', x === b));
        }
        store.set('mock', mock);
      }));
    });
    const submit = ({ scroll = true } = {}) => {
      if (!mock.submitted) savePart1();
      mock.submitted = true;
      store.set('mock', mock);
      // Part I
      let q1 = 0;
      host.querySelectorAll('.mk-theta').forEach((box) => {
        const item = thetaItems[Number(box.dataset.i)];
        const picked = box.querySelector('.pq-opt.picked');
        if (picked?.dataset.v === item.answer) q1 += 1;
        box.querySelectorAll('.pq-opt').forEach((x) => { x.disabled = true; x.classList.toggle('ok', x.dataset.v === item.answer); x.classList.toggle('bad', x === picked && x.dataset.v !== item.answer); });
        box.querySelector('.pq-why').hidden = false;
      });
      const q2r = checkGenerated(host.querySelector('#mk-q2'), avlP);
      host.querySelector('#mk-q2 .pq-why').innerHTML = q2r.html; host.querySelector('#mk-q2 .pq-why').hidden = false;
      const rtInput = host.querySelector('#mk-rt');
      const q3ok = Number(rtInput.value) === rt.calls;
      rtInput.classList.toggle('ok', q3ok); rtInput.classList.toggle('bad', !q3ok);
      host.querySelector('#mk-q3 .pq-why').innerHTML = `<p class="pq-state ${q3ok ? 'ok' : 'bad'}">เฉลย ${rt.calls} call</p><div class="pt-tree">${treeSvg(rt.tree)}</div><p class="pq-reason">${rich(rt.why)}</p>`;
      host.querySelector('#mk-q3 .pq-why').hidden = false;
      const q4r = checkGenerated(host.querySelector('#mk-q4'), bfP);
      host.querySelector('#mk-q4 .pq-why').innerHTML = `<p class="pq-state">${q4r.ok}/${q4r.total} ช่องถูก</p>${q4r.html}`; host.querySelector('#mk-q4 .pq-why').hidden = false;
      const part1 = q1 + q2r.ok * 4 + (q3ok ? 4 : 0) + Math.round((q4r.ok / Math.max(1, q4r.total)) * 5 * 10) / 10;
      // Part II
      host.querySelectorAll('section .pq[data-qid]').forEach((card) => revealMcq(card, ALL_MCQ.find((q) => q.id === card.dataset.qid), mock.answers[card.dataset.qid]));
      const s = scoreMcq(mock.answers, questions);
      const byTopic = {};
      for (const q of questions) {
        const t = (byTopic[q.topic] ||= { ok: 0, n: 0 });
        t.n += 1; if (mock.answers[q.id] === q.a) t.ok += 1;
      }
      const result = host.querySelector('#mk-result');
      result.innerHTML = `<section class="paper-section paper-result"><h2>ผลสอบ</h2><p class="paper-big">${(part1 + s.final).toFixed(1)} <small>คะแนน</small></p>
        <p>Part I: ${part1.toFixed(1)} / 18 (ข้อ 1: ${q1}/5 · ข้อ 2: ${q2r.ok * 4}/4 · ข้อ 3: ${q3ok ? 4 : 0}/4 · ข้อ 4: ${(Math.round((q4r.ok / Math.max(1, q4r.total)) * 50) / 10)}/5)</p>
        <p>Part II: คะแนนดิบ ${s.raw} → ${s.final} / 70 (ตอบ ${Object.keys(mock.answers).length} ข้อ)</p>
        <div class="pl-table-wrap"><table class="pl-table"><thead><tr><th>หัวข้อ</th><th>ถูก</th></tr></thead><tbody>${Object.entries(byTopic).map(([k, v]) => `<tr><td>${escapeHtml(TOPIC_NAME[k] || k)}</td><td>${v.ok}/${v.n}</td></tr>`).join('')}</tbody></table></div>
        <p class="pq-reason">กลยุทธ์ −0.5: ถ้าตัดตัวเลือกเหลือ 2 ข้อ การเดามีค่าคาดหวัง +0.25 ควรตอบ ถ้าเหลือ 4 ข้อ ค่าคาดหวัง −0.125 ควรเว้น</p></section>`;
      host.querySelector('#mk-submit').disabled = true;
      if (scroll) result.scrollIntoView({ behavior: 'smooth' });
    };
    host.querySelector('#mk-submit').addEventListener('click', () => submit());
    // A paper submitted earlier shows its graded state again after a reload.
    if (mock.submitted) submit({ scroll: false });
  };
  if (!mock) {
    host.innerHTML = `<h1 class="paper-title">ข้อสอบจำลอง Final (Paper)</h1><p class="paper-sub">สุ่มข้อสอบเต็มฉบับในรูปแบบปี 2023: Part I (Θ 5 ข้อ, AVL, recursion tree, ตาราง Bellman-Ford) และ Part II 70 ข้อ ตรวจและคิดคะแนน −0.5 ให้อัตโนมัติเมื่อกดส่ง คำตอบถูกบันทึกในเครื่อง ปิดหน้าแล้วกลับมาทำต่อได้</p><div class="paper-actions"><button type="button" class="paper-btn primary" id="mk-begin">เริ่มทำข้อสอบ</button></div>`;
    host.querySelector('#mk-begin').addEventListener('click', begin);
  } else renderMock();
}
