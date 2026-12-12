(function (global) {
  'use strict';

  const DEFAULT_KEY = 'ingilizce_lgs2027_v1';

  function defaultState() {
    return {
      activeUnit: 'unit3',
      activeSection: 0,
      completedExercises: {},
      savedInputs: {},
      selfAssessment: {},
      lgsResults: {}
    };
  }

  function createStore(storageLike, storageKey) {
    const key = storageKey || DEFAULT_KEY;
    let storage = storageLike;
    if (storage === undefined && typeof window !== 'undefined') {
      try {
        storage = window.localStorage;
      } catch (_) {
        storage = null;
      }
    }

    let state = defaultState();
    if (storage && typeof storage.getItem === 'function') {
      try {
        const raw = storage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            state = Object.assign(defaultState(), parsed);
          }
        }
      } catch (_) {
        state = defaultState();
      }
    }

    function persist() {
      if (storage && typeof storage.setItem === 'function') {
        try {
          storage.setItem(key, JSON.stringify(state));
        } catch (_) {
          // Graceful in-memory fallback when storage is unavailable
        }
      }
    }

    return {
      getState() {
        return state;
      },
      setActiveView(unit, section) {
        state.activeUnit = unit;
        state.activeSection = section;
        persist();
      },
      saveExerciseResult(exerciseId, result, inputs) {
        state.completedExercises[exerciseId] = {
          correct: result.correct,
          total: result.total
        };
        if (inputs !== undefined) {
          state.savedInputs[exerciseId] = inputs;
        }
        persist();
      },
      clearExercise(exerciseId) {
        delete state.completedExercises[exerciseId];
        delete state.savedInputs[exerciseId];
        persist();
      },
      saveSelfAssessment(itemId, value) {
        state.selfAssessment[itemId] = value;
        persist();
      },
      saveLgsResult(testKey, score) {
        state.lgsResults[testKey] = score;
        state.completedExercises[testKey] = {
          correct: score.correct,
          total: score.correct + score.wrong + score.blank
        };
        persist();
      },
      getUnitProgress(unitPrefix, totalExercises) {
        const prefix = unitPrefix + ':';
        const done = Object.keys(state.completedExercises).filter((k) => k.startsWith(prefix)).length;
        const safeTotal = Math.max(1, totalExercises);
        const percent = Math.min(100, Math.round((done / safeTotal) * 100));
        return { completed: done, total: safeTotal, percent };
      },
      resetUnit(unitPrefix) {
        const prefix = unitPrefix + ':';
        for (const mapName of ['completedExercises', 'savedInputs', 'selfAssessment', 'lgsResults']) {
          for (const k of Object.keys(state[mapName])) {
            if (k.startsWith(prefix) || k === unitPrefix) {
              delete state[mapName][k];
            }
          }
        }
        persist();
      }
    };
  }

  const api = { createStore, defaultState };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.IngilizceApp = global.IngilizceApp || {};
    global.IngilizceApp.State = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
