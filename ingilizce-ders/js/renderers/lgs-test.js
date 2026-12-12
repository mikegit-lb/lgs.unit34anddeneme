(function (global) {
  'use strict';

  const LR = (typeof module !== 'undefined' && module.exports)
    ? require('./lesson.js')
    : global.IngilizceApp.LessonRenderer;
  const E = (typeof module !== 'undefined' && module.exports)
    ? require('../evaluators.js')
    : global.IngilizceApp.Evaluators;

  const esc = LR.esc;

  function renderLgsTest(testKey, testSpec, savedResult) {
    const minutes = testSpec.durationMinutes || 25;
    let html = `<section class="lgs-section" data-lgs-key="${esc(testKey)}">`;
    html += `<div class="lgs-toolbar no-print">
      <div>
        <button type="button" class="btn btn-primary" data-lgs-mode="practice">Alıştırma Modu</button>
        <button type="button" class="btn btn-secondary" data-lgs-mode="exam">Deneme Modu (${minutes} dk)</button>
      </div>
      <div class="lgs-timer" data-role="lgs-timer" hidden>Kalan Süre: ${minutes}:00</div>
      <div>
        <button type="button" class="btn btn-primary" data-lgs-action="submit">Sınavı Bitir ve Değerlendir</button>
        <button type="button" class="btn" data-lgs-action="reset">Sıfırla</button>
      </div>
    </div>`;

    if (savedResult) {
      html += `<div class="callout"><strong>Son Kayıtlı Sonuç:</strong> ${savedResult.correct} Doğru, ${savedResult.wrong} Yanlış, ${savedResult.blank} Boş — <strong>LGS Net: ${savedResult.net}</strong></div>`;
    }

    html += '<div data-role="lgs-summary"></div>';

    testSpec.questions.forEach((q, idx) => {
      const qNum = q.number || (idx + 1);
      if (q.groupVisual) {
        html += LR.renderVisualCard(q.groupVisual);
      }
      html += `<article class="exercise-card lgs-card" data-lgs-q="${qNum}">`;
      if (q.sectionBanner) {
        html += `<div class="card-tag">${esc(q.sectionBanner)}</div>`;
      }
      html += `<h3>Soru ${qNum}</h3>`;
      if (q.visual) {
        html += LR.renderVisualCard(q.visual);
      }
      html += `<p style="white-space:pre-line">${esc(q.stem)}</p>`;
      html += '<div class="lgs-options">';
      ['A', 'B', 'C', 'D'].forEach((letter) => {
        html += `<button type="button" class="lgs-opt-btn" data-lgs-opt="${letter}"><strong>${letter})</strong> <span>${esc(q.options[letter])}</span></button>`;
      });
      html += '</div>';
      html += `<div class="lgs-explanation" data-lgs-exp="${qNum}" hidden><strong>Çözüm (${esc(q.answer)}):</strong> ${esc(q.explanation)}</div>`;
      html += '</article>';
    });

    html += `<div class="action-bar no-print" style="justify-content:center;margin-top:20px">
      <button type="button" class="btn btn-primary" data-lgs-action="submit">Sınavı Bitir ve Değerlendir</button>
    </div></section>`;
    return html;
  }

  function bindLgsTestEvents(container, testKey, testSpec, store, onProgress) {
    const root = container.querySelector(`[data-lgs-key="${testKey}"]`);
    if (!root) return;

    let mode = 'practice';
    let timerId = null;
    const answers = {};
    const qMap = {};
    testSpec.questions.forEach((q, i) => { qMap[String(q.number || i + 1)] = q; });

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startTimer() {
      stopTimer();
      let secs = (testSpec.durationMinutes || 25) * 60;
      const timerEl = root.querySelector('[data-role="lgs-timer"]');
      if (!timerEl) return;
      timerEl.hidden = false;
      const renderTick = () => {
        const m = Math.floor(secs / 60);
        const s = String(secs % 60).padStart(2, '0');
        timerEl.textContent = `Kalan Süre: ${m}:${s}`;
      };
      renderTick();
      timerId = setInterval(() => {
        secs--;
        if (secs <= 0) {
          stopTimer();
          timerEl.textContent = 'Süre Doldu';
          evaluateAll();
        } else {
          renderTick();
        }
      }, 1000);
    }

    function markQuestion(card, q, chosen) {
      card.querySelectorAll('.lgs-opt-btn').forEach((b) => {
        b.classList.remove('correct-ans', 'wrong-ans');
        const letter = b.getAttribute('data-lgs-opt');
        if (letter === q.answer) b.classList.add('correct-ans');
        else if (letter === chosen && chosen !== q.answer) b.classList.add('wrong-ans');
      });
      const exp = card.querySelector('[data-lgs-exp]');
      if (exp) exp.hidden = false;
    }

    function evaluateAll() {
      stopTimer();
      let correct = 0;
      let wrong = 0;
      testSpec.questions.forEach((q, i) => {
        const num = String(q.number || i + 1);
        const card = root.querySelector(`[data-lgs-q="${num}"]`);
        const chosen = answers[num];
        if (chosen) {
          if (chosen === q.answer) correct++;
          else wrong++;
        }
        if (card) markQuestion(card, q, chosen);
      });
      const score = E.calculateLgsScore(correct, wrong, testSpec.questions.length);
      store.saveLgsResult(testKey, score);
      if (onProgress) onProgress();

      const sum = root.querySelector('[data-role="lgs-summary"]');
      if (sum) {
        sum.innerHTML = `<div class="lesson-card" style="border-top-color:var(--accent-primary)">
          <h3>Sınav Sonucu</h3>
          <div class="score-summary">
            <div class="score-box"><strong>${score.correct}</strong>Doğru</div>
            <div class="score-box"><strong>${score.wrong}</strong>Yanlış</div>
            <div class="score-box"><strong>${score.blank}</strong>Boş</div>
            <div class="score-box"><strong>${score.net}</strong>LGS Net</div>
            <div class="score-box"><strong>%${score.percent}</strong>Başarı</div>
          </div>
        </div>`;
        sum.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    root.addEventListener('click', (ev) => {
      const btn = ev.target.closest('button');
      if (!btn) return;

      if (btn.hasAttribute('data-lgs-mode')) {
        mode = btn.getAttribute('data-lgs-mode');
        root.querySelectorAll('[data-lgs-mode]').forEach((b) => {
          b.classList.toggle('btn-primary', b === btn);
          b.classList.toggle('btn-secondary', b !== btn);
        });
        if (mode === 'exam') startTimer();
        else {
          stopTimer();
          const t = root.querySelector('[data-role="lgs-timer"]');
          if (t) t.hidden = true;
        }
        return;
      }

      if (btn.hasAttribute('data-lgs-opt')) {
        const card = btn.closest('[data-lgs-q]');
        const num = card.getAttribute('data-lgs-q');
        const letter = btn.getAttribute('data-lgs-opt');
        answers[num] = letter;
        card.querySelectorAll('.lgs-opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        if (mode === 'practice') {
          markQuestion(card, qMap[num], letter);
        }
        return;
      }

      const action = btn.getAttribute('data-lgs-action');
      if (action === 'submit') {
        evaluateAll();
      } else if (action === 'reset') {
        stopTimer();
        Object.keys(answers).forEach((k) => delete answers[k]);
        root.querySelectorAll('.lgs-opt-btn').forEach((b) => b.classList.remove('selected', 'correct-ans', 'wrong-ans'));
        root.querySelectorAll('[data-lgs-exp]').forEach((e) => { e.hidden = true; });
        const sum = root.querySelector('[data-role="lgs-summary"]');
        if (sum) sum.innerHTML = '';
      }
    });

    return { cleanup: stopTimer };
  }

  const api = { renderLgsTest, bindLgsTestEvents };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.IngilizceApp = global.IngilizceApp || {};
    global.IngilizceApp.LgsTestRenderer = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
