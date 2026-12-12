const test = require('node:test');
const assert = require('node:assert/strict');
const LR = require('../js/renderers/lesson.js');
const ER = require('../js/renderers/exercises.js');
const LTR = require('../js/renderers/lgs-test.js');

test('LessonRenderer renders all visual card types without broken img tags', () => {
  const visuals = [
    { type: 'recipe', title: 'Menemen', ingredients: '3 eggs', steps: ['Chop tomatoes.'] },
    { type: 'phone-screen', title: 'Screen', heading: 'No Service', body: 'Check signal' },
    { type: 'phone-note', title: 'Message', fields: [{ label: 'From', value: 'Ali' }] },
    { type: 'barchart', title: 'Chart', items: [{ label: 'Toast', value: 12 }] },
    { type: 'agenda', title: 'Agenda', headers: ['Day', 'Plan'], rows: [['Mon', 'Free']] },
    { type: 'poster', title: 'Museum', lines: ['Open 09:00'] },
    { type: 'picture-steps', title: 'Steps', tiles: [{ icon: '🍅', caption: 'Chop' }] }
  ];
  for (const v of visuals) {
    const html = LR.renderVisualCard(v);
    assert.ok(html.includes('visual-card'), `Failed for ${v.type}`);
    assert.ok(!html.includes('<img'), `Must not rely on external img tags for ${v.type}`);
  }
});

test('ExerciseRenderer renders prominent buttons and accessible ordering controls', () => {
  const ordHtml = ER.renderExerciseCard({
    id: 'u3:ex6',
    number: 6,
    type: 'ordering',
    title: 'Ordering',
    instruction: 'Put in order.',
    sets: [{
      id: 's1',
      title: 'Tea',
      steps: [{ id: 'a', text: 'First...' }, { id: 'b', text: 'Then...' }],
      initialOrder: ['b', 'a'],
      expectedOrder: ['a', 'b']
    }]
  });
  assert.ok(ordHtml.includes('Kontrol Et'));
  assert.ok(ordHtml.includes('data-move="up"'));
  assert.ok(ordHtml.includes('data-move="down"'));
});

test('LgsTestRenderer renders mode buttons and all A-D options', () => {
  const html = LTR.renderLgsTest('unit3:lgs', {
    durationMinutes: 25,
    questions: [{
      number: 1,
      stem: 'Sample stem?',
      options: { A: 'Opt A', B: 'Opt B', C: 'Opt C', D: 'Opt D' },
      answer: 'B',
      explanation: 'Çünkü B doğrudur.'
    }]
  });
  assert.ok(html.includes('Alıştırma Modu'));
  assert.ok(html.includes('Deneme Modu (25 dk)'));
  assert.ok(html.includes('data-lgs-opt="A"'));
  assert.ok(html.includes('data-lgs-opt="D"'));
});
