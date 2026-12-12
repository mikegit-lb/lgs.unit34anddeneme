(function (global) {
  'use strict';

  function normalizeAnswer(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/[’‘`]/g, "'")
      .replace(/İ/g, 'I')
      .replace(/ı/g, 'i')
      .trim()
      .toLowerCase()
      .replace(/[.,!?;:]+$/g, '')
      .replace(/\s+/g, ' ');
  }

  function matchesExpected(userVal, expected) {
    const normUser = normalizeAnswer(userVal);
    if (!normUser) return false;
    if (Array.isArray(expected)) {
      return expected.some((item) => normalizeAnswer(item) === normUser);
    }
    return normalizeAnswer(expected) === normUser;
  }

  function gradeFillBlank(userAnswers, expectedList) {
    let correct = 0;
    let unanswered = 0;
    const results = expectedList.map((expected, idx) => {
      const val = userAnswers[idx] || '';
      if (!normalizeAnswer(val)) {
        unanswered++;
        return 'empty';
      }
      if (matchesExpected(val, expected)) {
        correct++;
        return 'correct';
      }
      return 'incorrect';
    });
    return { correct, total: expectedList.length, unanswered, results };
  }

  function gradeMatching(userPairs, expectedPairs) {
    const keys = Object.keys(expectedPairs);
    let correct = 0;
    let unanswered = 0;
    const results = {};
    for (const k of keys) {
      const val = userPairs[k];
      if (!val) {
        unanswered++;
        results[k] = 'empty';
      } else if (normalizeAnswer(val) === normalizeAnswer(expectedPairs[k])) {
        correct++;
        results[k] = 'correct';
      } else {
        results[k] = 'incorrect';
      }
    }
    return { correct, total: keys.length, unanswered, results };
  }

  function gradeOrdering(userOrder, expectedOrder) {
    let correct = 0;
    const results = expectedOrder.map((expectedId, idx) => {
      if (userOrder[idx] === expectedId) {
        correct++;
        return 'correct';
      }
      return 'incorrect';
    });
    return {
      correct,
      total: expectedOrder.length,
      isExact: correct === expectedOrder.length,
      results
    };
  }

  function gradeCategorize(userMap, expectedMap) {
    return gradeMatching(userMap, expectedMap);
  }

  function gradeMultipleChoice(userAnswers, expectedAnswers) {
    return gradeMatching(userAnswers, expectedAnswers);
  }

  function gradeCrossword(userWords, expectedWords) {
    const keys = Object.keys(expectedWords);
    let correct = 0;
    let unanswered = 0;
    const results = {};
    for (const k of keys) {
      const val = userWords[k] || '';
      if (!normalizeAnswer(val)) {
        unanswered++;
        results[k] = 'empty';
      } else if (normalizeAnswer(val) === normalizeAnswer(expectedWords[k])) {
        correct++;
        results[k] = 'correct';
      } else {
        results[k] = 'incorrect';
      }
    }
    return { correct, total: keys.length, unanswered, results };
  }

  function calculateLgsScore(correct, wrong, total) {
    const safeTotal = Math.max(1, total);
    const blank = Math.max(0, safeTotal - correct - wrong);
    const net = Math.max(0, Number((correct - wrong / 3).toFixed(2)));
    const percent = Math.round((correct / safeTotal) * 100);
    return { correct, wrong, blank, net, percent };
  }

  const api = {
    normalizeAnswer,
    matchesExpected,
    gradeFillBlank,
    gradeMatching,
    gradeOrdering,
    gradeCategorize,
    gradeMultipleChoice,
    gradeCrossword,
    calculateLgsScore
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.IngilizceApp = global.IngilizceApp || {};
    global.IngilizceApp.Evaluators = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
