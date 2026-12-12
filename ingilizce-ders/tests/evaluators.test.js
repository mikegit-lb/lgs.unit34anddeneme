const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../js/evaluators.js');

test('normalizeAnswer handles whitespace, casing, punctuation, smart quotes, Turkish I', () => {
  assert.equal(E.normalizeAnswer('  First, '), 'first');
  assert.equal(E.normalizeAnswer('I’d   rather.'), "i'd rather");
  assert.equal(E.normalizeAnswer('İs   baked!'), 'is baked');
  assert.equal(E.normalizeAnswer('The water is boiled.'), 'the water is boiled');
});

test('gradeFillBlank handles variants and partial/empty submissions', () => {
  const res = E.gradeFillBlank(
    ['is baked', '', '  chopped  '],
    [['is baked', "'s baked"], 'are sliced', 'chopped']
  );
  assert.equal(res.correct, 2);
  assert.equal(res.total, 3);
  assert.equal(res.unanswered, 1);
  assert.deepEqual(res.results, ['correct', 'empty', 'correct']);
});

test('gradeMatching, gradeOrdering, gradeCategorize, gradeCrossword work accurately', () => {
  const m = E.gradeMatching({ a: '1', b: '3' }, { a: '1', b: '2', c: '3' });
  assert.equal(m.correct, 1);
  assert.equal(m.unanswered, 1);
  assert.deepEqual(m.results, { a: 'correct', b: 'incorrect', c: 'empty' });

  const o = E.gradeOrdering(['s1', 's3', 's2'], ['s1', 's2', 's3']);
  assert.equal(o.correct, 1);
  assert.equal(o.isExact, false);

  const cw = E.gradeCrossword({ 1: 'BOIL', 2: '' }, { 1: 'boil', 2: 'chop' });
  assert.equal(cw.correct, 1);
  assert.equal(cw.unanswered, 1);
});

test('calculateLgsScore applies 3 wrong = -1 right net rule', () => {
  const s = E.calculateLgsScore(17, 3, 20);
  assert.deepEqual(s, { correct: 17, wrong: 3, blank: 0, net: 16, percent: 85 });

  const s2 = E.calculateLgsScore(48, 6, 60);
  assert.deepEqual(s2, { correct: 48, wrong: 6, blank: 6, net: 46, percent: 80 });
});
