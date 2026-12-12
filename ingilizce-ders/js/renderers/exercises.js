(function (global) {
  'use strict';

  const LR = (typeof module !== 'undefined' && module.exports)
    ? require('./lesson.js')
    : global.IngilizceApp.LessonRenderer;
  const E = (typeof module !== 'undefined' && module.exports)
    ? require('../evaluators.js')
    : global.IngilizceApp.Evaluators;

  const esc = LR.esc;

  function renderWordBank(words) {
    if (!words || !words.length) return '';
    return `<div class="word-bank" aria-label="Kelime Kutusu">${words
      .map((w) => `<span class="word-chip">${esc(w)}</span>`)
      .join('')}</div>`;
  }

  function renderActionBar(ex) {
    const showGrade = !['writing', 'roleplay', 'open-prompt', 'self-assessment'].includes(ex.type);
    let html = '<div class="action-bar no-print">';
    if (showGrade) {
      html += '<button type="button" class="btn btn-primary" data-action="check">Kontrol Et</button>';
    }
    if (ex.hint) {
      html += '<button type="button" class="btn btn-secondary" data-action="hint">İpucu</button>';
    }
    if (showGrade || ex.sampleAnswer) {
      html += `<button type="button" class="btn btn-secondary" data-action="reveal">${showGrade ? 'Cevabı Gör' : 'Örnek Cevap'}</button>`;
    }
    if (ex.type !== 'self-assessment') {
      html += '<button type="button" class="btn" data-action="reset">Temizle</button>';
    }
    html += '</div>';
    if (ex.hint) {
      html += `<div class="hint-box" data-role="hint-box" hidden>${esc(ex.hint)}</div>`;
    }
    html += '<div data-role="feedback"></div>';
    return html;
  }

  function renderExerciseBody(ex, saved) {
    const s = saved || {};

    if (ex.type === 'matching') {
      const leftHtml = ex.pairs.map((p, i) => {
        const chosen = s[p.id] || '';
        return `<button type="button" class="btn match-btn" data-match-left="${esc(p.id)}"><span><strong>${i + 1}.</strong> ${esc(p.left)}</span><span class="match-badge" data-badge-for="${esc(p.id)}">${chosen ? esc(chosen) : '?'}</span></button>`;
      }).join('');
      const rightItems = ex.rightOrder || ex.pairs.map((p) => ({ key: p.rightKey, text: p.right }));
      const rightHtml = rightItems.map((r) => (
        `<button type="button" class="btn match-btn" data-match-right="${esc(r.key)}"><span><strong>${esc(r.key)})</strong> ${esc(r.text)}</span></button>`
      )).join('');
      return `<p style="font-size:0.94rem;color:var(--text-secondary)">Önce soldan bir madde seçin, ardından sağdaki eşine tıklayın.</p><div class="match-layout"><div class="match-col">${leftHtml}</div><div class="match-col">${rightHtml}</div></div>`;
    }

    if (ex.type === 'fill-blank') {
      let out = renderWordBank(ex.wordBank);
      if (ex.visual) out += LR.renderVisualCard(ex.visual);
      out += '<div class="exercise-list">';
      ex.items.forEach((item, i) => {
        const val = (Array.isArray(s) ? s[i] : '') || '';
        const promptHtml = esc(item.prompt).replace(
          '________',
          `<input type="text" class="blank-input" data-blank-idx="${i}" value="${esc(val)}" aria-label="Soru ${i + 1}">`
        );
        out += `<div class="q-row" data-row-idx="${i}"><strong>${i + 1}.</strong> ${promptHtml}<div class="answer-reveal" data-reveal-idx="${i}" hidden></div></div>`;
      });
      out += '</div>';
      return out;
    }

    if (ex.type === 'choice' || ex.type === 'odd-one-out' || ex.type === 'true-false' || ex.type === 'visual-choice') {
      let out = ex.visual ? LR.renderVisualCard(ex.visual) : '';
      out += '<div class="exercise-list">';
      ex.items.forEach((item, i) => {
        const key = String(item.id || i);
        const chosen = s[key] || '';
        const itemVisual = item.visual ? LR.renderVisualCard(item.visual) : '';
        const opts = item.options.map((opt) => {
          const val = typeof opt === 'string' ? opt : opt.value;
          const label = typeof opt === 'string' ? opt : opt.label;
          const sel = chosen === val ? ' selected' : '';
          return `<button type="button" class="choice-btn${sel}" data-choice-q="${esc(key)}" data-choice-val="${esc(val)}">${esc(label)}</button>`;
        }).join('');
        out += `<div class="q-row" data-row-key="${esc(key)}"><div><strong>${i + 1}.</strong> ${esc(item.prompt || '')}</div>${itemVisual}<div class="choice-group">${opts}</div><div class="answer-reveal" data-reveal-key="${esc(key)}" hidden></div></div>`;
      });
      out += '</div>';
      return out;
    }

    if (ex.type === 'crossword') {
      let out = '<div class="exercise-list">';
      ex.items.forEach((item, i) => {
        const key = String(item.id || i + 1);
        const val = s[key] || '';
        out += `<div class="q-row" data-row-key="${esc(key)}"><div><strong>${i + 1}.</strong> ${esc(item.clue)} <span style="color:var(--text-secondary)">(${item.answer.length} harf)</span></div><input type="text" class="blank-input" style="margin-top:6px" data-cw-key="${esc(key)}" value="${esc(val)}" maxlength="${item.answer.length + 4}" placeholder="Kelimeyi yaz..." aria-label="Bulmaca ${i + 1}"><div class="answer-reveal" data-reveal-key="${esc(key)}" hidden></div></div>`;
      });
      out += '</div>';
      return out;
    }

    if (ex.type === 'categorize') {
      const wordsHtml = ex.items.map((item) => {
        const assigned = s[item.word] || '';
        return `<button type="button" class="word-chip word-chip-btn" data-cat-word="${esc(item.word)}">${esc(item.word)}${assigned ? ` → ${esc(assigned)}` : ''}</button>`;
      }).join('');
      const bucketsHtml = ex.categories.map((cat) => (
        `<div class="bucket-box" data-bucket="${esc(cat)}"><h4 class="bucket-title">${esc(cat)}</h4><button type="button" class="btn btn-secondary" style="width:100%" data-cat-target="${esc(cat)}">Seçili kelimeyi buraya ekle</button><div class="word-bank" style="margin-top:8px" data-bucket-list="${esc(cat)}"></div></div>`
      )).join('');
      return `<p style="font-size:0.94rem;color:var(--text-secondary)">Önce bir kelime seçin, sonra ait olduğu kategoriye tıklayın.</p><div class="word-bank" data-role="cat-pool">${wordsHtml}</div><div class="bucket-grid">${bucketsHtml}</div>`;
    }

    if (ex.type === 'ordering') {
      let out = '';
      ex.sets.forEach((set, sIdx) => {
        const currentOrder = (s[set.id] && s[set.id].length === set.steps.length)
          ? s[set.id]
          : set.initialOrder;
        out += `<div class="visual-card" data-order-set="${esc(set.id)}"><div class="visual-title">${esc(set.title)}</div><div class="exercise-list" data-order-list="${esc(set.id)}">`;
        currentOrder.forEach((stepId, pos) => {
          const stepObj = set.steps.find((st) => st.id === stepId) || set.steps[pos];
          out += `<div class="q-row order-item" data-step-id="${esc(stepObj.id)}"><span><strong>${pos + 1}.</strong> ${esc(stepObj.text)}</span><div class="order-controls no-print"><button type="button" class="btn" data-move="up" aria-label="Yukarı taşı">▲</button><button type="button" class="btn" data-move="down" aria-label="Aşağı taşı">▼</button></div></div>`;
        });
        out += `</div><div class="answer-reveal" data-reveal-set="${esc(set.id)}" hidden></div></div>`;
      });
      return out;
    }

    if (ex.type === 'transform' || ex.type === 'error-correction') {
      let out = ex.visual ? LR.renderVisualCard(ex.visual) : '';
      out += '<div class="exercise-list">';
      ex.items.forEach((item, i) => {
        const val = (Array.isArray(s) ? s[i] : '') || '';
        out += `<div class="q-row" data-row-idx="${i}"><div><strong>${i + 1}.</strong> ${esc(item.prompt)}</div><input type="text" class="blank-input wide" data-blank-idx="${i}" value="${esc(val)}" placeholder="Doğru cümleyi yaz..." aria-label="Cümle ${i + 1}"><div class="answer-reveal" data-reveal-idx="${i}" hidden></div></div>`;
      });
      out += '</div>';
      return out;
    }

    if (ex.type === 'reading') {
      let out = LR.renderVisualCard(ex.passage);
      if (ex.mcQuestions && ex.mcQuestions.length) {
        out += '<h4 style="margin:14px 0 8px">Çoktan Seçmeli Sorular</h4><div class="exercise-list">';
        ex.mcQuestions.forEach((q, i) => {
          const key = `mc_${i}`;
          const chosen = s[key] || '';
          const opts = q.options.map((opt) => {
            const sel = chosen === opt.key ? ' selected' : '';
            return `<button type="button" class="choice-btn${sel}" data-choice-q="${key}" data-choice-val="${esc(opt.key)}"><strong>${esc(opt.key)})</strong> ${esc(opt.text)}</button>`;
          }).join('');
          out += `<div class="q-row" data-row-key="${key}"><div><strong>${i + 1}.</strong> ${esc(q.prompt)}</div><div class="choice-group">${opts}</div><div class="answer-reveal" data-reveal-key="${key}" hidden></div></div>`;
        });
        out += '</div>';
      }
      if (ex.openQuestions && ex.openQuestions.length) {
        out += '<h4 style="margin:14px 0 8px">Açık Uçlu Sorular</h4><div class="exercise-list">';
        ex.openQuestions.forEach((q, i) => {
          out += `<div class="q-row"><div><strong>${i + 1}.</strong> ${esc(q.prompt)}</div><input type="text" class="blank-input wide" placeholder="Kısa cevabını yaz..."><div class="answer-reveal" data-open-ans="${i}" hidden>Örnek cevap: ${esc(q.sample)}</div></div>`;
        });
        out += '</div>';
      }
      return out;
    }

    if (ex.type === 'mixed-review') {
      let out = '<div class="exercise-list">';
      ex.items.forEach((item, i) => {
        const key = String(i);
        const val = s[key] || '';
        if (item.kind === 'choice') {
          const opts = item.options.map((opt) => {
            const sel = val === opt ? ' selected' : '';
            return `<button type="button" class="choice-btn${sel}" data-mixed-choice="${key}" data-val="${esc(opt)}">${esc(opt)}</button>`;
          }).join('');
          out += `<div class="q-row" data-row-key="${key}"><div><strong>${i + 1}.</strong> ${esc(item.prompt)}</div><div class="choice-group">${opts}</div><div class="answer-reveal" data-reveal-key="${key}" hidden></div></div>`;
        } else {
          out += `<div class="q-row" data-row-key="${key}"><div><strong>${i + 1}.</strong> ${esc(item.prompt)}</div><input type="text" class="blank-input wide" data-mixed-input="${key}" value="${esc(val)}" placeholder="Cevabını yaz..."><div class="answer-reveal" data-reveal-key="${key}" hidden></div></div>`;
        }
      });
      out += '</div>';
      return out;
    }

    if (ex.type === 'writing' || ex.type === 'open-prompt') {
      let out = ex.visual ? LR.renderVisualCard(ex.visual) : '';
      if (ex.prompts && ex.prompts.length) {
        out += '<div class="exercise-list">';
        ex.prompts.forEach((p, i) => {
          out += `<div class="q-row"><div><strong>${i + 1}.</strong> ${esc(p)}</div><input type="text" class="blank-input wide" placeholder="Cevabını buraya yaz..."></div>`;
        });
        out += '</div>';
      } else {
        out += `<textarea class="text-area" placeholder="Yazını buraya yaz..."></textarea>`;
      }
      if (ex.checklist && ex.checklist.length) {
        out += '<div class="visual-card"><div class="visual-title">Kontrol Listesi (Checklist)</div>';
        ex.checklist.forEach((c) => {
          out += `<label class="checklist-item"><input type="checkbox"><span>${esc(c)}</span></label>`;
        });
        out += '</div>';
      }
      if (ex.sampleAnswer) {
        out += `<div class="callout" data-role="sample-box" hidden><strong>Örnek Cevap:</strong><br>${esc(ex.sampleAnswer).replace(/\n/g, '<br>')}</div>`;
      }
      return out;
    }

    if (ex.type === 'roleplay') {
      const cards = ex.cards.map((c, i) => (
        `<div class="visual-card"><div class="visual-title">Senaryo ${i + 1}: ${esc(c.title)}</div><p><strong>Öğrenci A:</strong> ${esc(c.roleA)}</p><p><strong>Öğrenci B:</strong> ${esc(c.roleB)}</p></div>`
      )).join('');
      return cards;
    }

    if (ex.type === 'self-assessment') {
      let out = '<div class="exercise-list">';
      ex.items.forEach((item, i) => {
        const key = `${ex.id}_sa_${i}`;
        const val = s[key] || '';
        out += `<div class="q-row" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span><strong>${i + 1}.</strong> ${esc(item)}</span><div class="choice-group" style="margin:0"><button type="button" class="choice-btn${val === 'yes' ? ' selected' : ''}" data-sa-key="${esc(key)}" data-sa-val="yes">✔ Yapabiliyorum</button><button type="button" class="choice-btn${val === 'no' ? ' selected' : ''}" data-sa-key="${esc(key)}" data-sa-val="no">✘ Tekrar Etmeliyim</button></div></div>`;
      });
      out += '</div>';
      return out;
    }

    return '';
  }

  function renderExerciseCard(ex, savedState) {
    return `<section class="exercise-card" data-exercise-id="${esc(ex.id)}" data-exercise-type="${esc(ex.type)}"><span class="card-tag">Alıştırma ${esc(ex.number)}</span><h3>${esc(ex.title)}</h3><p>${esc(ex.instruction)}</p>${renderExerciseBody(ex, savedState)}${renderActionBar(ex)}</section>`;
  }

  function showFeedback(card, correct, total, unanswered) {
    const fb = card.querySelector('[data-role="feedback"]');
    if (!fb) return;
    if (unanswered > 0) {
      fb.innerHTML = `<div class="feedback-banner feedback-warn">Sonuç: ${correct} / ${total} doğru. Boş bırakılan ${unanswered} soru var.</div>`;
    } else if (correct === total) {
      fb.innerHTML = `<div class="feedback-banner feedback-ok">Harika! Tüm sorular doğru (${correct} / ${total}).</div>`;
    } else {
      fb.innerHTML = `<div class="feedback-banner feedback-err">Sonuç: ${correct} / ${total} doğru. Kırmızı işaretli soruları tekrar deneyebilirsin.</div>`;
    }
  }

  function bindExerciseEvents(container, exercises, store, onProgress) {
    const exMap = {};
    exercises.forEach((ex) => { exMap[ex.id] = ex; });

    // Local transient state per exercise card
    const matchState = {};
    const catState = {};

    container.querySelectorAll('.exercise-card').forEach((card) => {
      const exId = card.getAttribute('data-exercise-id');
      const ex = exMap[exId];
      if (!ex) return;

      if (ex.type === 'matching') {
        matchState[exId] = { pickedLeft: null, pairs: Object.assign({}, store.getState().savedInputs[exId] || {}) };
      }
      if (ex.type === 'categorize') {
        catState[exId] = { pickedWord: null, map: Object.assign({}, store.getState().savedInputs[exId] || {}) };
        refreshBuckets(card, catState[exId].map);
      }

      card.addEventListener('click', (ev) => {
        const btn = ev.target.closest('button');
        if (!btn) return;

        // Choice buttons
        if (btn.hasAttribute('data-choice-q')) {
          const qk = btn.getAttribute('data-choice-q');
          card.querySelectorAll(`[data-choice-q="${qk}"]`).forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
          return;
        }

        // Mixed choice buttons
        if (btn.hasAttribute('data-mixed-choice')) {
          const qk = btn.getAttribute('data-mixed-choice');
          card.querySelectorAll(`[data-mixed-choice="${qk}"]`).forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
          return;
        }

        // Matching left/right
        if (btn.hasAttribute('data-match-left')) {
          const lid = btn.getAttribute('data-match-left');
          matchState[exId].pickedLeft = lid;
          card.querySelectorAll('[data-match-left]').forEach((b) => b.classList.remove('active-pick'));
          btn.classList.add('active-pick');
          return;
        }
        if (btn.hasAttribute('data-match-right')) {
          const rkey = btn.getAttribute('data-match-right');
          const lid = matchState[exId].pickedLeft;
          if (!lid) return;
          matchState[exId].pairs[lid] = rkey;
          const badge = card.querySelector(`[data-badge-for="${lid}"]`);
          if (badge) badge.textContent = rkey;
          card.querySelectorAll('[data-match-left]').forEach((b) => b.classList.remove('active-pick'));
          matchState[exId].pickedLeft = null;
          return;
        }

        // Categorize word & target
        if (btn.hasAttribute('data-cat-word')) {
          const w = btn.getAttribute('data-cat-word');
          catState[exId].pickedWord = w;
          card.querySelectorAll('[data-cat-word]').forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
          return;
        }
        if (btn.hasAttribute('data-cat-target')) {
          const cat = btn.getAttribute('data-cat-target');
          const w = catState[exId].pickedWord;
          if (!w) return;
          catState[exId].map[w] = cat;
          catState[exId].pickedWord = null;
          card.querySelectorAll('[data-cat-word]').forEach((b) => b.classList.remove('selected'));
          refreshBuckets(card, catState[exId].map);
          return;
        }

        // Ordering up/down
        if (btn.hasAttribute('data-move')) {
          const dir = btn.getAttribute('data-move');
          const row = btn.closest('.order-item');
          const list = row.parentElement;
          if (dir === 'up' && row.previousElementSibling) {
            list.insertBefore(row, row.previousElementSibling);
          } else if (dir === 'down' && row.nextElementSibling) {
            list.insertBefore(row.nextElementSibling, row);
          }
          Array.from(list.children).forEach((el, idx) => {
            const strong = el.querySelector('strong');
            if (strong) strong.textContent = `${idx + 1}.`;
          });
          return;
        }

        // Self-assessment
        if (btn.hasAttribute('data-sa-key')) {
          const key = btn.getAttribute('data-sa-key');
          const val = btn.getAttribute('data-sa-val');
          card.querySelectorAll(`[data-sa-key="${key}"]`).forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
          store.saveSelfAssessment(key, val);
          store.saveExerciseResult(exId, { correct: 1, total: 1 });
          if (onProgress) onProgress();
          return;
        }

        const action = btn.getAttribute('data-action');
        if (action === 'hint') {
          const hb = card.querySelector('[data-role="hint-box"]');
          if (hb) hb.hidden = !hb.hidden;
          return;
        }

        if (action === 'reveal') {
          revealAnswers(card, ex);
          return;
        }

        if (action === 'reset') {
          store.clearExercise(exId);
          resetCard(card, ex, matchState[exId], catState[exId]);
          if (onProgress) onProgress();
          return;
        }

        if (action === 'check') {
          gradeCard(card, ex, matchState[exId], catState[exId], store);
          if (onProgress) onProgress();
        }
      });
    });
  }

  function refreshBuckets(card, map) {
    card.querySelectorAll('[data-bucket-list]').forEach((el) => { el.innerHTML = ''; });
    Object.keys(map).forEach((w) => {
      const cat = map[w];
      const list = card.querySelector(`[data-bucket-list="${cat}"]`);
      if (list) {
        const chip = document.createElement('span');
        chip.className = 'word-chip';
        chip.textContent = w;
        list.appendChild(chip);
      }
      const btn = card.querySelector(`[data-cat-word="${w}"]`);
      if (btn) btn.textContent = `${w} → ${cat}`;
    });
  }

  function revealAnswers(card, ex) {
    if (ex.type === 'fill-blank' || ex.type === 'transform' || ex.type === 'error-correction') {
      ex.items.forEach((item, i) => {
        const el = card.querySelector(`[data-reveal-idx="${i}"]`);
        const ans = Array.isArray(item.answer) ? item.answer[0] : item.answer;
        if (el) { el.textContent = `Doğru cevap: ${ans}`; el.hidden = false; }
      });
    } else if (ex.type === 'choice' || ex.type === 'odd-one-out' || ex.type === 'true-false' || ex.type === 'visual-choice') {
      ex.items.forEach((item, i) => {
        const key = String(item.id || i);
        const el = card.querySelector(`[data-reveal-key="${key}"]`);
        if (el) { el.textContent = `Doğru cevap: ${item.answer}`; el.hidden = false; }
      });
    } else if (ex.type === 'crossword') {
      ex.items.forEach((item, i) => {
        const key = String(item.id || i + 1);
        const el = card.querySelector(`[data-reveal-key="${key}"]`);
        if (el) { el.textContent = `Doğru cevap: ${item.answer}`; el.hidden = false; }
      });
    } else if (ex.type === 'matching') {
      const fb = card.querySelector('[data-role="feedback"]');
      const list = ex.pairs.map((p, i) => `${i + 1}-${p.rightKey}`).join(', ');
      if (fb) fb.innerHTML = `<div class="hint-box"><strong>Doğru eşleştirmeler:</strong> ${esc(list)}</div>`;
    } else if (ex.type === 'categorize') {
      const grouped = {};
      ex.categories.forEach((c) => { grouped[c] = []; });
      ex.items.forEach((it) => { if (grouped[it.category]) grouped[it.category].push(it.word); });
      const fb = card.querySelector('[data-role="feedback"]');
      const lines = ex.categories.map((c) => `<strong>${esc(c)}:</strong> ${esc(grouped[c].join(', '))}`).join('<br>');
      if (fb) fb.innerHTML = `<div class="hint-box">${lines}</div>`;
    } else if (ex.type === 'ordering') {
      ex.sets.forEach((set) => {
        const el = card.querySelector(`[data-reveal-set="${set.id}"]`);
        if (el) {
          const ordered = set.expectedOrder.map((id, idx) => {
            const st = set.steps.find((s) => s.id === id);
            return `${idx + 1}) ${st ? st.text : id}`;
          }).join(' | ');
          el.textContent = `Doğru sıra: ${ordered}`;
          el.hidden = false;
        }
      });
    } else if (ex.type === 'reading') {
      (ex.mcQuestions || []).forEach((q, i) => {
        const el = card.querySelector(`[data-reveal-key="mc_${i}"]`);
        if (el) { el.textContent = `Doğru cevap: ${q.answer}`; el.hidden = false; }
      });
      card.querySelectorAll('[data-open-ans]').forEach((el) => { el.hidden = false; });
    } else if (ex.type === 'mixed-review') {
      ex.items.forEach((item, i) => {
        const el = card.querySelector(`[data-reveal-key="${i}"]`);
        const ans = Array.isArray(item.answer) ? item.answer[0] : item.answer;
        if (el) { el.textContent = `Doğru cevap: ${ans}`; el.hidden = false; }
      });
    } else if (ex.sampleAnswer) {
      const sb = card.querySelector('[data-role="sample-box"]');
      if (sb) sb.hidden = !sb.hidden;
    }
  }

  function resetCard(card, ex, mState, cState) {
    card.querySelectorAll('.q-row').forEach((r) => r.classList.remove('is-correct', 'is-incorrect', 'is-empty'));
    card.querySelectorAll('.answer-reveal').forEach((r) => { r.hidden = true; });
    card.querySelectorAll('input[type="text"], textarea').forEach((el) => { el.value = ''; });
    card.querySelectorAll('.choice-btn.selected').forEach((el) => el.classList.remove('selected'));
    const fb = card.querySelector('[data-role="feedback"]');
    if (fb) fb.innerHTML = '';
    if (mState) {
      mState.pairs = {};
      mState.pickedLeft = null;
      card.querySelectorAll('[data-badge-for]').forEach((b) => { b.textContent = '?'; });
    }
    if (cState) {
      cState.map = {};
      cState.pickedWord = null;
      card.querySelectorAll('[data-cat-word]').forEach((b) => {
        b.textContent = b.getAttribute('data-cat-word');
        b.classList.remove('selected');
      });
      card.querySelectorAll('[data-bucket-list]').forEach((b) => { b.innerHTML = ''; });
    }
  }

  function gradeCard(card, ex, mState, cState, store) {
    if (ex.type === 'fill-blank' || ex.type === 'transform' || ex.type === 'error-correction') {
      const inputs = ex.items.map((_, i) => {
        const el = card.querySelector(`[data-blank-idx="${i}"]`);
        return el ? el.value : '';
      });
      const res = E.gradeFillBlank(inputs, ex.items.map((it) => it.answer));
      res.results.forEach((st, i) => {
        const row = card.querySelector(`[data-row-idx="${i}"]`);
        if (row) {
          row.classList.remove('is-correct', 'is-incorrect', 'is-empty');
          row.classList.add(`is-${st}`);
        }
      });
      showFeedback(card, res.correct, res.total, res.unanswered);
      store.saveExerciseResult(ex.id, res, inputs);
      return;
    }

    if (ex.type === 'choice' || ex.type === 'odd-one-out' || ex.type === 'true-false' || ex.type === 'visual-choice') {
      const user = {};
      const expected = {};
      ex.items.forEach((item, i) => {
        const key = String(item.id || i);
        expected[key] = item.answer;
        const sel = card.querySelector(`[data-choice-q="${key}"].selected`);
        if (sel) user[key] = sel.getAttribute('data-choice-val');
      });
      const res = E.gradeMultipleChoice(user, expected);
      Object.keys(res.results).forEach((k) => {
        const row = card.querySelector(`[data-row-key="${k}"]`);
        if (row) {
          row.classList.remove('is-correct', 'is-incorrect', 'is-empty');
          row.classList.add(`is-${res.results[k]}`);
        }
      });
      showFeedback(card, res.correct, res.total, res.unanswered);
      store.saveExerciseResult(ex.id, res, user);
      return;
    }

    if (ex.type === 'matching') {
      const expected = {};
      ex.pairs.forEach((p) => { expected[p.id] = p.rightKey; });
      const res = E.gradeMatching(mState.pairs, expected);
      showFeedback(card, res.correct, res.total, res.unanswered);
      store.saveExerciseResult(ex.id, res, mState.pairs);
      return;
    }

    if (ex.type === 'crossword') {
      const user = {};
      const expected = {};
      ex.items.forEach((item, i) => {
        const key = String(item.id || i + 1);
        expected[key] = item.answer;
        const inp = card.querySelector(`[data-cw-key="${key}"]`);
        user[key] = inp ? inp.value : '';
      });
      const res = E.gradeCrossword(user, expected);
      Object.keys(res.results).forEach((k) => {
        const row = card.querySelector(`[data-row-key="${k}"]`);
        if (row) {
          row.classList.remove('is-correct', 'is-incorrect', 'is-empty');
          row.classList.add(`is-${res.results[k]}`);
        }
      });
      showFeedback(card, res.correct, res.total, res.unanswered);
      store.saveExerciseResult(ex.id, res, user);
      return;
    }

    if (ex.type === 'categorize') {
      const expected = {};
      ex.items.forEach((it) => { expected[it.word] = it.category; });
      const res = E.gradeCategorize(cState.map, expected);
      showFeedback(card, res.correct, res.total, res.unanswered);
      store.saveExerciseResult(ex.id, res, cState.map);
      return;
    }

    if (ex.type === 'ordering') {
      let totalCorrect = 0;
      let totalSteps = 0;
      const savedOrders = {};
      ex.sets.forEach((set) => {
        const list = card.querySelector(`[data-order-list="${set.id}"]`);
        const userOrder = Array.from(list.children).map((el) => el.getAttribute('data-step-id'));
        savedOrders[set.id] = userOrder;
        const res = E.gradeOrdering(userOrder, set.expectedOrder);
        totalCorrect += res.correct;
        totalSteps += res.total;
        Array.from(list.children).forEach((el, idx) => {
          el.classList.remove('is-correct', 'is-incorrect');
          el.classList.add(res.results[idx] === 'correct' ? 'is-correct' : 'is-incorrect');
        });
      });
      showFeedback(card, totalCorrect, totalSteps, 0);
      store.saveExerciseResult(ex.id, { correct: totalCorrect, total: totalSteps }, savedOrders);
      return;
    }

    if (ex.type === 'reading') {
      const user = {};
      const expected = {};
      (ex.mcQuestions || []).forEach((q, i) => {
        const key = `mc_${i}`;
        expected[key] = q.answer;
        const sel = card.querySelector(`[data-choice-q="${key}"].selected`);
        if (sel) user[key] = sel.getAttribute('data-choice-val');
      });
      const res = E.gradeMultipleChoice(user, expected);
      Object.keys(res.results).forEach((k) => {
        const row = card.querySelector(`[data-row-key="${k}"]`);
        if (row) {
          row.classList.remove('is-correct', 'is-incorrect', 'is-empty');
          row.classList.add(`is-${res.results[k]}`);
        }
      });
      showFeedback(card, res.correct, res.total, res.unanswered);
      store.saveExerciseResult(ex.id, res, user);
      return;
    }

    if (ex.type === 'mixed-review') {
      let correct = 0;
      let unanswered = 0;
      const saved = {};
      ex.items.forEach((item, i) => {
        const key = String(i);
        let val = '';
        if (item.kind === 'choice') {
          const sel = card.querySelector(`[data-mixed-choice="${key}"].selected`);
          val = sel ? sel.getAttribute('data-val') : '';
        } else {
          const inp = card.querySelector(`[data-mixed-input="${key}"]`);
          val = inp ? inp.value : '';
        }
        saved[key] = val;
        const row = card.querySelector(`[data-row-key="${key}"]`);
        row.classList.remove('is-correct', 'is-incorrect', 'is-empty');
        if (!E.normalizeAnswer(val)) {
          unanswered++;
          row.classList.add('is-empty');
        } else if (E.matchesExpected(val, item.answer)) {
          correct++;
          row.classList.add('is-correct');
        } else {
          row.classList.add('is-incorrect');
        }
      });
      showFeedback(card, correct, ex.items.length, unanswered);
      store.saveExerciseResult(ex.id, { correct, total: ex.items.length }, saved);
    }
  }

  const api = { renderExerciseCard, bindExerciseEvents };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.IngilizceApp = global.IngilizceApp || {};
    global.IngilizceApp.ExerciseRenderer = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
