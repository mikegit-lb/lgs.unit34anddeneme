const test = require('node:test');
const assert = require('node:assert/strict');
const { createStore } = require('../js/state.js');

test('state persists and resets only target unit', () => {
  const mem = {};
  const mockStorage = {
    getItem: (k) => mem[k] || null,
    setItem: (k, v) => { mem[k] = v; }
  };

  const store = createStore(mockStorage, 'test_key');
  store.setActiveView('unit4', 2);
  store.saveExerciseResult('unit3:ex1', { correct: 9, total: 10 }, { a: '1' });
  store.saveExerciseResult('unit4:ex1', { correct: 10, total: 10 }, { a: '1' });

  const reloaded = createStore(mockStorage, 'test_key');
  assert.equal(reloaded.getState().activeUnit, 'unit4');
  assert.equal(reloaded.getUnitProgress('unit3', 25).completed, 1);

  reloaded.resetUnit('unit3');
  assert.equal(reloaded.getUnitProgress('unit3', 25).completed, 0);
  assert.equal(reloaded.getUnitProgress('unit4', 25).completed, 1);
});

test('state handles corrupted JSON and throwing storage safely', () => {
  const brokenStorage = {
    getItem: () => '{invalid json',
    setItem: () => { throw new Error('QuotaExceeded'); }
  };

  const store = createStore(brokenStorage, 'broken');
  assert.equal(store.getState().activeUnit, 'unit3');
  assert.doesNotThrow(() => store.saveExerciseResult('unit3:ex2', { correct: 5, total: 5 }, []));
  assert.equal(store.getUnitProgress('unit3', 10).percent, 10);
});
