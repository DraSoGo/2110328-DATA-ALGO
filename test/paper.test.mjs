import test from 'node:test';
import assert from 'node:assert/strict';
import { pageRoute } from '../src/lib/content.js';
import { bellmanFordTable, GENERATORS, INF, parseCell } from '../src/paper/gen.js';
import { MCQ_DS } from '../src/paper/data/mcq-ds.js';
import { MCQ_ALGO } from '../src/paper/data/mcq-algo.js';
import { AVLQ, RECTREE, THETA } from '../src/paper/data/written.js';
import { LESSONS } from '../src/paper/data/lessons.js';
import { ALL_MCQ, buildMock, generatedMarkup, paperMarkup, scoreMcq, TOPICS } from '../src/paper/view.js';

test('paper routes parse sections, args and query strings', () => {
  assert.equal(pageRoute('#/paper').page, 'paper');
  assert.equal(pageRoute('#/paper').section, null);
  assert.deepEqual([pageRoute('#/paper/drill/bellman-ford').section, pageRoute('#/paper/drill/bellman-ford').arg], ['drill', 'bellman-ford']);
  assert.equal(pageRoute('#/paper/mcq?topic=avl').section, 'mcq');
});

test('Bellman-Ford table reproduces the 2023 Final answer key', () => {
  // Graph of Final 2023 Q4 (nodes S, A..E); the key's last row is 0 10 −3 20 17 30.
  const N = ['S', 'A', 'B', 'C', 'D', 'E'];
  const edges = [['S', 'B', 5], ['S', 'A', 10], ['A', 'B', -11], ['A', 'C', 10], ['B', 'D', 20], ['C', 'B', -22], ['C', 'E', 10], ['E', 'B', -33], ['E', 'D', 20]]
    .map(([u, v, w]) => ({ u: N.indexOf(u), v: N.indexOf(v), w }));
  const rows = bellmanFordTable(6, edges, 0);
  assert.deepEqual(rows[0], [0, INF, INF, INF, INF, INF]);
  assert.deepEqual(rows[1], [0, 10, 5, INF, INF, INF]);
  assert.deepEqual(rows[5], [0, 10, -3, 20, 17, 30]);
});

test('cell parser accepts infinity spellings', () => {
  for (const s of ['∞', 'inf', 'INF', 'oo']) assert.equal(parseCell(s), INF);
  assert.equal(parseCell(' -3 '), -3);
});

test('generators are deterministic and render for many seeds', () => {
  for (const [kind, make] of Object.entries(GENERATORS)) {
    assert.deepEqual(make(42), make(42), kind);
    for (let seed = 1; seed <= 60; seed += 1) {
      const p = make(seed * 7919);
      assert.ok(generatedMarkup(p).length > 50, `${kind} ${seed}`);
      if (kind === 'avl') {
        assert.ok(p.a >= 0 && p.a < p.options.length);
        assert.equal(new Set(p.options).size, p.options.length, 'AVL options are distinct');
      }
    }
  }
});

test('MCQ bank entries are well formed with unique ids', () => {
  const ids = new Set();
  const topicKeys = new Set([...TOPICS.ds, ...TOPICS.algo].map(([k]) => k));
  for (const [side, bank] of [['ds', MCQ_DS], ['algo', MCQ_ALGO]]) {
    assert.ok(bank.length >= 100, `${side} bank size ${bank.length}`);
    assert.equal(bank.filter((q) => q.source === '2023').length, 35, `${side} has all 35 Final 2023 items`);
    for (const q of bank) {
      assert.ok(!ids.has(q.id), `duplicate id ${q.id}`);
      ids.add(q.id);
      assert.equal(q.side, side, q.id);
      assert.ok(topicKeys.has(q.topic), `${q.id} topic ${q.topic}`);
      assert.equal(q.o.length, 4, q.id);
      assert.equal(new Set(q.o).size, 4, `${q.id} has duplicate options`);
      assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < 4, q.id);
      assert.ok(q.q && q.why, q.id);
    }
  }
});

test('written drill banks are consistent', () => {
  const size = (n) => (n ? 1 + (n.c || []).reduce((s, k) => s + size(k), 0) : 0);
  for (const r of RECTREE) assert.equal(size(r.tree), r.calls, r.id);
  for (const t of THETA) assert.ok(t.code && t.answer && t.choices.length >= 3, t.id);
  assert.ok(AVLQ.length > 0);
});

test('every lesson renders and every MCQ topic has a lesson', () => {
  const keys = new Set(LESSONS.map((l) => l.key));
  for (const lesson of LESSONS) {
    const html = paperMarkup({ section: 'lessons', arg: lesson.key });
    assert.ok(html.includes(lesson.title.replace(/&/g, '&amp;')) || html.length > 200, lesson.key);
  }
  for (const q of ALL_MCQ) assert.ok(keys.has(q.topic), `no lesson for topic ${q.topic}`);
});

test('mock paper has 35 + 35 questions and −0.5 scoring floors at 0', () => {
  const mock = buildMock(123);
  assert.equal(mock.mcq.length, 70);
  assert.equal(new Set(mock.mcq.map((m) => m.id)).size, 70);
  assert.equal(mock.theta.length, 5);
  const qs = mock.mcq.map((m) => ALL_MCQ.find((q) => q.id === m.id));
  assert.equal(qs.slice(0, 35).every((q) => q.side === 'ds'), true);
  assert.equal(qs.slice(35).every((q) => q.side === 'algo'), true);
  const wrong = Object.fromEntries(qs.slice(0, 4).map((q) => [q.id, (q.a + 1) % 4]));
  assert.deepEqual(scoreMcq(wrong, qs), { raw: -2, final: 0 });
  const mixed = { [qs[0].id]: qs[0].a, [qs[1].id]: qs[1].a, [qs[2].id]: (qs[2].a + 1) % 4 };
  assert.deepEqual(scoreMcq(mixed, qs), { raw: 1.5, final: 1.5 });
});

test('English mode covers every question and lesson and shows no Thai', async () => {
  const { setLang } = await import('../src/lib/i18n.js');
  const { MCQ_DS_EN } = await import('../src/paper/data/en/mcq-ds.js');
  const { MCQ_ALGO_EN } = await import('../src/paper/data/en/mcq-algo.js');
  const { LESSONS_EN } = await import('../src/paper/data/en/lessons.js');
  const { THETA_EN, RECTREE_EN, AVLQ_EN } = await import('../src/paper/data/en/written.js');
  const { localMcq, mcqMarkup } = await import('../src/paper/view.js');
  const thai = /[฀-๿]/;
  for (const q of MCQ_DS) assert.ok(MCQ_DS_EN[q.id]?.o?.length === 4, `en ${q.id}`);
  for (const q of MCQ_ALGO) assert.ok(MCQ_ALGO_EN[q.id]?.o?.length === 4, `en ${q.id}`);
  for (const [bank, map] of [[THETA, THETA_EN], [RECTREE, RECTREE_EN], [AVLQ, AVLQ_EN]]) {
    for (const item of bank) assert.ok(map[item.id]?.why, `en ${item.id}`);
  }
  assert.deepEqual(LESSONS_EN.map((l) => l.key), LESSONS.map((l) => l.key));
  setLang('en');
  try {
    for (const route of [{}, { section: 'drill' }, ...LESSONS.map((l) => ({ section: 'lessons', arg: l.key }))]) {
      const html = paperMarkup(route);
      assert.ok(!thai.test(html), `Thai text in English page ${route.section}/${route.arg}: ${html.match(/.{0,30}[฀-๿]+.{0,30}/)?.[0]}`);
    }
    for (const q of ALL_MCQ) {
      const html = mcqMarkup(q, 1, [0, 1, 2, 3]);
      assert.ok(!thai.test(html), `Thai text in English question ${q.id}`);
      assert.equal(localMcq(q).a, q.a);
    }
    for (const kind of Object.keys(GENERATORS)) assert.ok(!thai.test(generatedMarkup(GENERATORS[kind](5))), kind);
  } finally {
    setLang('en');
  }
});
