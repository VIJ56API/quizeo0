/* ============================================================
   result.js — Result Page Display Logic
============================================================ */

function initResult() {
  requireAuth();
  setNavUser();

  const result = Storage.getResult();
  if (!result) {
    window.location.href = 'dashboard.html';
    return;
  }

  const { total, correct, wrong, percentage, langName } = result;

  // Grade / Emoji
  let emoji = '🎯', title = 'Great Job!', subtitle = '';
  if      (percentage >= 90) { emoji='🏆'; title='Outstanding!';   subtitle='You absolutely nailed it!' }
  else if (percentage >= 75) { emoji='🌟'; title='Excellent!';      subtitle='You have a strong grasp of the topic.' }
  else if (percentage >= 60) { emoji='👍'; title='Good Job!';       subtitle='Solid performance — keep it up!' }
  else if (percentage >= 40) { emoji='📚'; title='Keep Practicing'; subtitle='Review the topics and try again.' }
  else                       { emoji='💪'; title='Don\'t Give Up!'; subtitle='Every attempt is a step forward.' }

  document.getElementById('resultEmoji').textContent    = emoji;
  document.getElementById('resultTitle').textContent    = title;
  document.getElementById('resultSubtitle').textContent = subtitle;
  document.getElementById('resultLang').textContent     = `${langName} Quiz`;

  document.getElementById('statTotal').textContent   = total;
  document.getElementById('statCorrect').textContent = correct;
  document.getElementById('statWrong').textContent   = wrong;
  document.getElementById('percentDisplay').textContent = percentage + '%';

  // Animated ring
  animateRing(percentage);
}

function animateRing(pct) {
  const circle = document.getElementById('scoreRingFill');
  if (!circle) return;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  circle.style.strokeDasharray  = circumference;
  circle.style.strokeDashoffset = circumference;

  setTimeout(() => {
    const offset = circumference - (pct / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }, 300);
}

function restartQuiz() {
  Storage.clearQuizState();
  window.location.href = 'dashboard.html';
}
