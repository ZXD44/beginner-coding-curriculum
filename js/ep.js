// Shared lightweight helper for tabs, quizzes, code runners, and progress
(function () {
  // Language tabs (works on both index.html and episode pages)
  document.querySelectorAll('.tabs').forEach((group) => {
    const btns = group.querySelectorAll('[data-tab]');
    const panels = group.parentElement.querySelectorAll('[data-panel]');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        btns.forEach((b) => b.classList.toggle('active', b === btn));
        panels.forEach((p) => p.classList.toggle('hidden', p.dataset.panel !== target));
      });
    });
  });

  const ep = document.body.dataset.ep;
  if (!ep) return;

  const bar = document.getElementById('epBar');
  const pctEl = document.getElementById('epPercent');
  const tasks = document.querySelectorAll('[data-task]');
  const doneSet = new Set();

  function saveProgress(pct) {
    if (bar) bar.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
    localStorage.setItem('ep' + ep + '-progress', String(pct));
    localStorage.setItem('ep' + ep + '-completed', String(pct === 100));
  }

  function markDone(id) {
    doneSet.add(id);
    const pct = tasks.length ? Math.round((doneSet.size / tasks.length) * 100) : 100;
    saveProgress(pct);
  }

  const saved = parseInt(localStorage.getItem('ep' + ep + '-progress') || '0', 10) || 0;
  if (bar) bar.style.width = saved + '%';
  if (pctEl) pctEl.textContent = saved + '%';

  // Quizzes
  document.querySelectorAll('.quiz[data-answer]').forEach((quiz, idx) => {
    const ans = quiz.dataset.answer;
    const msg = quiz.querySelector('.quiz-msg');
    quiz.querySelectorAll('button[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.opt === ans;
        quiz.querySelectorAll('button[data-opt]').forEach((b) => b.classList.remove('correct', 'wrong'));
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (msg) {
          msg.textContent = ok ? 'ถูกต้อง' : 'ยังไม่ถูก ลองใหม่อีกครั้ง';
          msg.className = 'quiz-msg ' + (ok ? 'ok' : 'err');
        }
        if (ok) markDone('q' + idx);
      });
    });
  });

  // JS Code Runners
  document.querySelectorAll('.runner').forEach((runner, idx) => {
    const input = runner.querySelector('textarea');
    const out = runner.querySelector('.runner-out');
    const msg = runner.querySelector('.quiz-msg');
    const expect = runner.dataset.expect || '';
    runner.querySelector('.run-btn')?.addEventListener('click', () => {
      let logs = '';
      const orig = console.log;
      console.log = (...a) => { logs += a.join(' ') + '\n'; };
      try {
        new Function(input.value)();
        out.textContent = logs.trim() || '(ไม่มีผลลัพธ์)';
        const ok = !expect || logs.includes(expect);
        if (msg) {
          msg.textContent = ok ? 'ผ่านแล้ว' : 'ผลลัพธ์ต้องมีคำว่า "' + expect + '"';
          msg.className = 'quiz-msg ' + (ok ? 'ok' : 'err');
        }
        if (ok) markDone('r' + idx);
      } catch (e) {
        out.textContent = 'Error: ' + e.message;
        if (msg) { msg.textContent = 'โค้ดมีข้อผิดพลาด'; msg.className = 'quiz-msg err'; }
      } finally {
        console.log = orig;
      }
    });
  });
})();

// Copy code buttons (used on cheat-sheet pages)
document.querySelectorAll('.btn-copy').forEach((btn) => {
  btn.addEventListener('click', () => {
    const code = btn.closest('.cheat-card')?.querySelector('pre.code')?.textContent || '';
    navigator.clipboard?.writeText(code).then(() => {
      const orig = btn.textContent;
      btn.textContent = 'คัดลอกแล้ว';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('copied');
      }, 1500);
    });
  });
});
