(function (global) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderVisualCard(v) {
    if (!v) return '';
    const title = v.title ? `<div class="visual-title">${esc(v.title)}</div>` : '';

    if (v.type === 'recipe') {
      const ing = v.ingredients ? `<p><strong>Ingredients:</strong> ${esc(v.ingredients)}</p>` : '';
      const steps = (v.steps || []).map((s) => `<li>${esc(s)}</li>`).join('');
      return `<div class="visual-card">${title}${ing}<ol>${steps}</ol></div>`;
    }

    if (v.type === 'table' || v.type === 'agenda') {
      const ths = (v.headers || []).map((h) => `<th>${esc(h)}</th>`).join('');
      const rows = (v.rows || [])
        .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
        .join('');
      return `<div class="visual-card">${title}<div class="data-table-wrap"><table class="data-table"><thead><tr>${ths}</tr></thead><tbody>${rows}</tbody></table></div></div>`;
    }

    if (v.type === 'barchart') {
      const maxVal = Math.max(1, ...(v.items || []).map((i) => i.value));
      const rows = (v.items || [])
        .map((i) => {
          const pct = Math.round((i.value / maxVal) * 100);
          return `<div class="bar-row"><span><strong>${esc(i.label)}</strong></span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><span>${esc(i.value)}</span></div>`;
        })
        .join('');
      return `<div class="visual-card">${title}<div class="barchart">${rows}</div></div>`;
    }

    if (v.type === 'phone-screen') {
      return `<div class="visual-card">${title}<div class="phone-frame"><div class="phone-status-bar"><span>${esc(v.signal || '4G')}</span><span>${esc(v.time || '14:20')}</span><span>${esc(v.battery || '85%')}</span></div><div style="text-align:center;padding:8px 0"><div style="font-size:1.7rem">${esc(v.icon || '📱')}</div><strong>${esc(v.heading || '')}</strong><p style="margin:6px 0 0;color:var(--text-secondary)">${esc(v.body || '')}</p></div></div></div>`;
    }

    if (v.type === 'phone-note') {
      const fields = (v.fields || [])
        .map((f) => `<p style="margin:4px 0"><strong>${esc(f.label)}:</strong> ${esc(f.value)}</p>`)
        .join('');
      return `<div class="visual-card"><div class="phone-note">${title}${fields}</div></div>`;
    }

    if (v.type === 'voicemail' || v.type === 'passage' || v.type === 'poster') {
      const lines = (v.lines || [v.text || '']).map((l) => `<p style="margin:6px 0">${esc(l)}</p>`).join('');
      return `<div class="visual-card">${title}${lines}</div>`;
    }

    if (v.type === 'picture-steps') {
      const tiles = (v.tiles || [])
        .map((t, idx) => `<div class="picture-tile"><span class="picture-icon">${esc(t.icon || '🖼️')}</span><strong>${esc(t.label || `${idx + 1}.`)}</strong><div style="font-size:0.9rem;color:var(--text-secondary)">${esc(t.caption)}</div></div>`)
        .join('');
      return `<div class="visual-card">${title}<div class="picture-grid">${tiles}</div></div>`;
    }

    if (v.type === 'dialogue') {
      const lines = (v.lines || [])
        .map((l) => `<p style="margin:5px 0"><strong>${esc(l.speaker)}:</strong> ${esc(l.text)}</p>`)
        .join('');
      return `<div class="visual-card">${title}${lines}</div>`;
    }

    return `<div class="visual-card">${title}<p>${esc(v.text || '')}</p></div>`;
  }

  function renderLessonBlock(lesson) {
    if (!lesson) return '';
    let html = `<article class="lesson-card"><span class="card-tag">Konu Anlatımı</span><h3>${esc(lesson.title)}</h3>`;

    if (lesson.intro) {
      html += `<p>${esc(lesson.intro)}</p>`;
    }

    if (lesson.bullets && lesson.bullets.length) {
      html += '<ul>' + lesson.bullets.map((b) => `<li>${esc(b)}</li>`).join('') + '</ul>';
    }

    if (lesson.tables && lesson.tables.length) {
      for (const tbl of lesson.tables) {
        html += tbl.title ? `<h4 style="margin:14px 0 6px">${esc(tbl.title)}</h4>` : '';
        const ths = tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('');
        const rows = tbl.rows
          .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
          .join('');
        html += `<div class="data-table-wrap"><table class="data-table"><thead><tr>${ths}</tr></thead><tbody>${rows}</tbody></table></div>`;
      }
    }

    if (lesson.visuals && lesson.visuals.length) {
      for (const v of lesson.visuals) {
        html += renderVisualCard(v);
      }
    }

    if (lesson.tip) {
      html += `<div class="callout"><strong>İpucu:</strong> ${esc(lesson.tip)}</div>`;
    }

    if (lesson.commonMistakes && lesson.commonMistakes.length) {
      const items = lesson.commonMistakes.map((m) => `<li>${esc(m)}</li>`).join('');
      html += `<div class="callout callout-warn"><strong>Sık Yapılan Hatalar:</strong><ul style="margin:6px 0 0">${items}</ul></div>`;
    }

    html += '</article>';
    return html;
  }

  const api = { esc, renderVisualCard, renderLessonBlock };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.IngilizceApp = global.IngilizceApp || {};
    global.IngilizceApp.LessonRenderer = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
