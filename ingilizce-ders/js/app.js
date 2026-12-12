(function (global) {
  'use strict';

  function getUnitTotalExercises(unitData) {
    if (!unitData || !unitData.sections) return 1;
    let count = 0;
    unitData.sections.forEach((sec) => {
      if (sec.exercises) count += sec.exercises.length;
      if (sec.lgsTest) count += 1;
    });
    return Math.max(1, count);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderAnswerKey(unitData) {
    let html = `<section class="section-hero"><h2>Cevap Anahtarı — ${esc(unitData.title)}</h2><p>Tüm bölümlerin cevapları ve LGS 2027 sorularının 1 cümlelik Türkçe çözüm açıklamaları.</p></section>`;

    if (unitData.questions) {
      // Combined 60-question exam
      html += '<article class="lesson-card"><h3>60 Soruluk Büyük LGS Denemesi Cevap Anahtarı</h3><div class="exercise-list">';
      unitData.questions.forEach((q) => {
        html += `<div class="q-row"><strong>${q.number}. ${esc(q.answer)}</strong> — ${esc(q.explanation)}</div>`;
      });
      html += '</div></article>';
      return html;
    }

    unitData.sections.forEach((sec) => {
      html += `<article class="lesson-card"><h3>${esc(sec.title)}</h3>`;
      (sec.exercises || []).forEach((ex) => {
        html += `<p style="margin:10px 0 4px"><strong>Alıştırma ${ex.number} (${esc(ex.title)}):</strong></p>`;
        if (ex.type === 'matching') {
          html += `<p>${esc(ex.pairs.map((p, i) => `${i + 1}-${p.rightKey}`).join(', '))}</p>`;
        } else if (ex.type === 'fill-blank' || ex.type === 'transform' || ex.type === 'error-correction') {
          html += '<ol>' + ex.items.map((it) => `<li>${esc(Array.isArray(it.answer) ? it.answer[0] : it.answer)}</li>`).join('') + '</ol>';
        } else if (ex.type === 'choice' || ex.type === 'odd-one-out' || ex.type === 'true-false' || ex.type === 'visual-choice') {
          html += `<p>${esc(ex.items.map((it, i) => `${i + 1}. ${it.answer}`).join(' | '))}</p>`;
        } else if (ex.type === 'crossword') {
          html += `<p>${esc(ex.items.map((it, i) => `${i + 1}. ${it.answer}`).join(', '))}</p>`;
        } else if (ex.type === 'categorize') {
          const g = {};
          ex.categories.forEach((c) => { g[c] = []; });
          ex.items.forEach((it) => { if (g[it.category]) g[it.category].push(it.word); });
          html += ex.categories.map((c) => `<p><strong>${esc(c)}:</strong> ${esc(g[c].join(', '))}</p>`).join('');
        } else if (ex.type === 'ordering') {
          ex.sets.forEach((s) => {
            const ord = s.expectedOrder.map((id, idx) => {
              const st = s.steps.find((x) => x.id === id);
              return `${idx + 1}) ${st ? st.text : id}`;
            }).join(' → ');
            html += `<p><strong>${esc(s.title)}:</strong> ${esc(ord)}</p>`;
          });
        } else if (ex.type === 'reading') {
          if (ex.mcQuestions) {
            html += `<p><strong>Çoktan Seçmeli:</strong> ${esc(ex.mcQuestions.map((q, i) => `${i + 1}-${q.answer}`).join(', '))}</p>`;
          }
          if (ex.openQuestions) {
            html += '<ol>' + ex.openQuestions.map((q) => `<li>${esc(q.sample)}</li>`).join('') + '</ol>';
          }
        } else if (ex.type === 'mixed-review') {
          html += '<ol>' + ex.items.map((it) => `<li>${esc(Array.isArray(it.answer) ? it.answer[0] : it.answer)}</li>`).join('') + '</ol>';
        } else if (ex.sampleAnswer) {
          html += `<p style="white-space:pre-line">${esc(ex.sampleAnswer)}</p>`;
        } else {
          html += '<p>Öğrenci yanıtı / öz değerlendirme.</p>';
        }
      });

      if (sec.lgsTest) {
        html += '<div class="exercise-list">';
        sec.lgsTest.questions.forEach((q, idx) => {
          html += `<div class="q-row"><strong>Soru ${q.number || idx + 1}: ${esc(q.answer)}</strong> — ${esc(q.explanation)}</div>`;
        });
        html += '</div>';
      }
      html += '</article>';
    });
    return html;
  }

  function init(doc) {
    const d = doc || document;
    const AppNS = global.IngilizceApp;
    const store = AppNS.State.createStore();
    const LR = AppNS.LessonRenderer;
    const ER = AppNS.ExerciseRenderer;
    const LTR = AppNS.LgsTestRenderer;

    const units = {
      unit3: AppNS.Data.unit3,
      unit4: AppNS.Data.unit4,
      combinedExam: AppNS.Data.combinedExam
    };

    let showingAnswerKey = false;
    let activeCleanup = null;

    const tabsEl = d.getElementById('unit-tabs');
    const navEl = d.getElementById('section-nav');
    const stageEl = d.getElementById('main-stage');
    const fillEl = d.getElementById('progress-bar-fill');
    const labelEl = d.getElementById('progress-label');
    const keyBtn = d.getElementById('answer-key-toggle');
    const printBtn = d.getElementById('print-btn');
    const resetBtn = d.getElementById('reset-unit-btn');

    function updateProgress() {
      const st = store.getState();
      const unitId = st.activeUnit;
      const unit = units[unitId];
      if (!unit) return;
      const total = unitId === 'combinedExam' ? 1 : getUnitTotalExercises(unit);
      const prog = store.getUnitProgress(unitId, total);
      fillEl.style.width = `${prog.percent}%`;
      labelEl.textContent = unitId === 'combinedExam'
        ? (st.lgsResults['combinedExam:lgs'] ? `Büyük Deneme Net: ${st.lgsResults['combinedExam:lgs'].net}` : 'Büyük Deneme: Hazır')
        : `İlerleme: ${prog.completed} / ${prog.total} (%${prog.percent})`;
    }

    function renderTabs() {
      const active = store.getState().activeUnit;
      const defs = [
        { id: 'unit3', label: 'Unit 3: In the Kitchen' },
        { id: 'unit4', label: 'Unit 4: On the Phone' },
        { id: 'combinedExam', label: 'Büyük Deneme (60 Soru)' }
      ];
      tabsEl.innerHTML = defs.map((t) => (
        `<button type="button" class="btn-tab${active === t.id ? ' active' : ''}" role="tab" aria-selected="${active === t.id}" data-unit="${t.id}">${t.label}</button>`
      )).join('');
    }

    function renderSidebar() {
      const st = store.getState();
      const unit = units[st.activeUnit];
      if (st.activeUnit === 'combinedExam') {
        navEl.innerHTML = `
          <button type="button" class="nav-btn${!showingAnswerKey ? ' active' : ''}" data-sec="0"><span>60 Soruluk Deneme</span><span class="nav-status">80 dk</span></button>
          <button type="button" class="nav-btn${showingAnswerKey ? ' active' : ''}" data-sec="key"><span>Cevap Anahtarı</span><span class="nav-status">60</span></button>`;
        return;
      }

      let html = unit.sections.map((sec, idx) => {
        const doneCount = (sec.exercises || []).filter((ex) => st.completedExercises[ex.id]).length
          + (sec.lgsTest && st.completedExercises[sec.lgsTest.id] ? 1 : 0);
        const totalCount = (sec.exercises || []).length + (sec.lgsTest ? 1 : 0);
        const isActive = !showingAnswerKey && st.activeSection === idx;
        return `<button type="button" class="nav-btn${isActive ? ' active' : ''}" data-sec="${idx}"><span>${esc(sec.shortTitle || sec.title)}</span><span class="nav-status">${doneCount}/${totalCount}</span></button>`;
      }).join('');

      html += `<button type="button" class="nav-btn${showingAnswerKey ? ' active' : ''}" data-sec="key"><span>Cevap Anahtarı</span><span class="nav-status">Tümü</span></button>`;
      navEl.innerHTML = html;
    }

    function renderStage() {
      if (activeCleanup) {
        activeCleanup();
        activeCleanup = null;
      }

      const st = store.getState();
      const unit = units[st.activeUnit];

      if (showingAnswerKey) {
        stageEl.innerHTML = renderAnswerKey(unit);
        stageEl.focus();
        return;
      }

      if (st.activeUnit === 'combinedExam') {
        const testKey = 'combinedExam:lgs';
        let html = `<section class="section-hero"><h2>${esc(unit.title)}</h2><p>${esc(unit.subtitle)}</p></section>`;
        html += LTR.renderLgsTest(testKey, unit, st.lgsResults[testKey]);
        stageEl.innerHTML = html;
        const handle = LTR.bindLgsTestEvents(stageEl, testKey, unit, store, () => {
          updateProgress();
          renderSidebar();
        });
        if (handle && handle.cleanup) activeCleanup = handle.cleanup;
        stageEl.focus();
        return;
      }

      const secIdx = Math.max(0, Math.min(st.activeSection, unit.sections.length - 1));
      const sec = unit.sections[secIdx];
      let html = `<section class="section-hero"><h2>${esc(sec.title)}</h2><p>${esc(sec.subtitle || '')}</p></section>`;

      if (sec.lesson) {
        html += LR.renderLessonBlock(sec.lesson);
      }

      (sec.exercises || []).forEach((ex) => {
        const saved = ex.type === 'self-assessment' ? st.selfAssessment : st.savedInputs[ex.id];
        html += ER.renderExerciseCard(ex, saved);
      });

      if (sec.lgsTest) {
        html += LTR.renderLgsTest(sec.lgsTest.id, sec.lgsTest, st.lgsResults[sec.lgsTest.id]);
      }

      html += `<footer class="stage-footer no-print">
        <button type="button" class="btn btn-secondary" data-nav-step="prev" ${secIdx === 0 ? 'disabled' : ''}>← Önceki Bölüm</button>
        <button type="button" class="btn btn-primary" data-nav-step="next">${secIdx < unit.sections.length - 1 ? 'Sonraki Bölüm →' : 'Büyük Denemeye Geç (60 Soru) →'}</button>
      </footer>`;

      stageEl.innerHTML = html;

      if (sec.exercises && sec.exercises.length) {
        ER.bindExerciseEvents(stageEl, sec.exercises, store, () => {
          updateProgress();
          renderSidebar();
        });
      }
      if (sec.lgsTest) {
        const handle = LTR.bindLgsTestEvents(stageEl, sec.lgsTest.id, sec.lgsTest, store, () => {
          updateProgress();
          renderSidebar();
        });
        if (handle && handle.cleanup) activeCleanup = handle.cleanup;
      }

      stageEl.querySelectorAll('[data-nav-step]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const dir = btn.getAttribute('data-nav-step');
          if (dir === 'prev' && secIdx > 0) {
            store.setActiveView(st.activeUnit, secIdx - 1);
          } else if (dir === 'next') {
            if (secIdx < unit.sections.length - 1) {
              store.setActiveView(st.activeUnit, secIdx + 1);
            } else {
              store.setActiveView('combinedExam', 0);
            }
          }
          showingAnswerKey = false;
          renderAll();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });

      stageEl.focus();
    }

    function renderAll() {
      renderTabs();
      renderSidebar();
      updateProgress();
      renderStage();
    }

    tabsEl.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-unit]');
      if (!btn) return;
      showingAnswerKey = false;
      store.setActiveView(btn.getAttribute('data-unit'), 0);
      renderAll();
    });

    navEl.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-sec]');
      if (!btn) return;
      const val = btn.getAttribute('data-sec');
      if (val === 'key') {
        showingAnswerKey = true;
      } else {
        showingAnswerKey = false;
        store.setActiveView(store.getState().activeUnit, Number(val));
      }
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    keyBtn.addEventListener('click', () => {
      showingAnswerKey = !showingAnswerKey;
      renderSidebar();
      renderStage();
    });

    printBtn.addEventListener('click', () => window.print());

    resetBtn.addEventListener('click', () => {
      const u = store.getState().activeUnit;
      if (window.confirm('Bu bölümdeki kayıtlı cevaplarını sıfırlamak istiyor musun?')) {
        store.resetUnit(u);
        renderAll();
      }
    });

    renderAll();
  }

  const api = { init, renderAnswerKey, getUnitTotalExercises };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.IngilizceApp = global.IngilizceApp || {};
    global.IngilizceApp.App = api;
    if (typeof document !== 'undefined') {
      document.addEventListener('DOMContentLoaded', () => init(document));
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
