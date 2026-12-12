const test = require('node:test');
const assert = require('node:assert/strict');

const LR = require('../js/renderers/lesson.js');
const ER = require('../js/renderers/exercises.js');
const LTR = require('../js/renderers/lgs-test.js');
const App = require('../js/app.js');
const combinedExam = require('../js/data/combined-exam.js');

function loadUnit(prefix) {
  const p1 = require(`../js/data/${prefix}-part1.js`);
  const p2 = require(`../js/data/${prefix}-part2.js`);
  const p3 = require(`../js/data/${prefix}-part3.js`);
  return {
    id: prefix,
    title: prefix === 'unit3' ? 'Unit 3: In the Kitchen' : 'Unit 4: On the Phone',
    sections: [...p1.sections, ...p2.sections, ...p3.sections]
  };
}

test('combined 60-question exam has 60 balanced questions with Turkish explanations', () => {
  assert.equal(combinedExam.questions.length, 60);
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  combinedExam.questions.forEach((q, idx) => {
    assert.equal(q.number, idx + 1);
    assert.ok(['A', 'B', 'C', 'D'].includes(q.answer));
    assert.ok(q.explanation && q.explanation.length > 8);
    counts[q.answer]++;
  });
  assert.deepEqual(counts, { A: 15, B: 15, C: 15, D: 15 });
  const html = LTR.renderLgsTest('combinedExam:lgs', combinedExam);
  assert.ok(html.includes('Soru 1'));
  assert.ok(html.includes('Soru 60'));
  const keyHtml = App.renderAnswerKey(combinedExam);
  assert.ok(keyHtml.includes('60. D'));
});

test('Unit 3 and Unit 4 integrate cleanly with all renderers and Answer Key', () => {
  for (const prefix of ['unit3', 'unit4']) {
    const unit = loadUnit(prefix);
    assert.equal(unit.sections.length, 7, `${prefix} must have 7 sections`);
    assert.equal(App.getUnitTotalExercises(unit), 25, `${prefix} must have 24 exercises + 1 LGS test`);
    unit.sections.forEach((sec) => {
      if (sec.lesson) {
        assert.ok(LR.renderLessonBlock(sec.lesson).includes('lesson-card'));
      }
      (sec.exercises || []).forEach((ex) => {
        const html = ER.renderExerciseCard(ex);
        assert.ok(html.includes('exercise-card'), `Failed to render ${ex.id}`);
      });
      if (sec.lgsTest) {
        const html = LTR.renderLgsTest(sec.lgsTest.id, sec.lgsTest);
        assert.ok(html.includes('Soru 20'));
      }
    });
    const keyHtml = App.renderAnswerKey(unit);
    assert.ok(keyHtml.includes('Alıştırma 1'));
    assert.ok(keyHtml.includes('Alıştırma 24'));
    assert.ok(keyHtml.includes('Soru 20:'));
  }
});
