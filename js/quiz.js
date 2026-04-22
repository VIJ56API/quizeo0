/* ============================================================
   quiz.js — Quiz Flow & Navigation Logic
============================================================ */

let quizState = {
  questions:   [],
  current:     0,
  score:       0,
  lang:        '',
  langName:    '',
  answered:    false,
};

/* ── Init Quiz Page ──────────────────────────────────────── */
function initQuiz() {
  requireAuth();
  setNavUser();

  const state = Storage.getQuizState();
  if (!state || !state.lang) {
    window.location.href = 'dashboard.html';
    return;
  }

  quizState.lang     = state.lang;
  quizState.langName = state.langName;
  quizState.questions = QuizData.getQuestions(state.lang, 10);
  quizState.current  = 0;
  quizState.score    = 0;
  quizState.answered = false;

  renderQuestion();
}

/* ── Render Current Question ─────────────────────────────── */
function renderQuestion() {
  const q     = quizState.questions[quizState.current];
  const total = quizState.questions.length;
  const idx   = quizState.current;

  // Progress
  const pct = ((idx) / total) * 100;
  document.getElementById('progressFill').style.width  = pct + '%';
  document.getElementById('progressLabel').textContent = `Question ${idx + 1} of ${total}`;
  document.getElementById('progressCount').textContent = `${idx + 1}/${total}`;

  // Meta
  document.getElementById('questionNumber').textContent = `Q${idx + 1}`;
  document.getElementById('questionLang').textContent   = quizState.langName;
  document.getElementById('questionText').textContent   = q.question;

  // Live score
  document.getElementById('liveScore').innerHTML =
    `Score: <span>${quizState.score}</span>`;

  // Options
  const letters = ['A','B','C','D'];
  const optList = document.getElementById('optionsList');
  optList.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className   = 'option-btn animate-fadeIn';
    btn.style.animationDelay = (i * 0.07) + 's';
    btn.dataset.value = opt;
    btn.innerHTML = `
      <span class="option-letter">${letters[i]}</span>
      <span class="option-text">${opt}</span>
    `;
    btn.addEventListener('click', () => selectOption(btn, opt));
    optList.appendChild(btn);
  });

  // Next button
  const nextBtn = document.getElementById('nextBtn');
  nextBtn.disabled = true;
  nextBtn.textContent = (idx === total - 1) ? 'Finish Quiz →' : 'Next Question →';

  quizState.answered = false;

  // Animate card
  const card = document.getElementById('questionCard');
  card.classList.remove('animate-scaleIn');
  void card.offsetWidth;
  card.classList.add('animate-scaleIn');
}

/* ── Select Option ───────────────────────────────────────── */
function selectOption(clickedBtn, selected) {
  if (quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.current];
  const allBtns = document.querySelectorAll('.option-btn');

  allBtns.forEach(btn => {
    btn.disabled = true;
    const val = btn.dataset.value;
    if (val === q.correct) {
      btn.classList.add('correct');
    } else if (val === selected && selected !== q.correct) {
      btn.classList.add('wrong');
    }
  });

  if (selected === q.correct) quizState.score++;

  document.getElementById('nextBtn').disabled = false;
}

/* ── Next Question ───────────────────────────────────────── */
function nextQuestion() {
  quizState.current++;
  if (quizState.current >= quizState.questions.length) {
    finishQuiz();
  } else {
    renderQuestion();
  }
}

/* ── Finish Quiz ─────────────────────────────────────────── */
function finishQuiz() {
  const total      = quizState.questions.length;
  const correct    = quizState.score;
  const wrong      = total - correct;
  const percentage = Math.round((correct / total) * 100);

  Storage.saveResult({
    lang: quizState.lang, langName: quizState.langName,
    total, correct, wrong, percentage,
    date: new Date().toISOString(),
  });

  Storage.clearQuizState();
  window.location.href = 'result.html';
}

/* ── Dashboard: Language Selection ──────────────────────── */
function initDashboard() {
  requireAuth();
  setNavUser();
  renderStats();
  renderLanguages();
}

function renderStats() {
  const stats = Storage.getStats();
  const el = (id) => document.getElementById(id);
  if (el('statQuizzes'))   el('statQuizzes').textContent   = stats.totalQuizzes   || 0;
  if (el('statCorrect'))   el('statCorrect').textContent   = stats.totalCorrect   || 0;
  if (el('statBest'))      el('statBest').textContent      = (stats.bestScore     || 0) + '%';
  if (el('statAccuracy'))  el('statAccuracy').textContent  =
    stats.totalQuestions ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100) + '%' : '—';
}

let selectedLang = null;

function renderLanguages() {
  const langs   = QuizData.getAllLanguages();
  const grid    = document.getElementById('langGrid');
  if (!grid) return;

  grid.innerHTML = '';
  langs.forEach(lang => {
    const card = document.createElement('div');
    card.className = 'lang-card animate-fadeInUp';
    card.dataset.key = lang.key;
    card.innerHTML = `
      <span class="lang-emoji">${lang.emoji}</span>
      <span class="lang-name">${lang.name}</span>
      <span class="lang-count">${lang.count} questions</span>
    `;
    card.addEventListener('click', () => selectLanguage(lang.key, lang.name, lang.emoji));
    grid.appendChild(card);
  });
}

function selectLanguage(key, name, emoji) {
  selectedLang = key;
  document.querySelectorAll('.lang-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.key === key);
  });

  const tag    = document.getElementById('selectedLangTag');
  const startBtn = document.getElementById('startQuizBtn');
  const ctaText  = document.getElementById('ctaSelectedLang');

  if (tag) tag.innerHTML = `${emoji} ${name} selected`;
  if (ctaText) ctaText.style.display = 'inline-flex';
  if (startBtn) startBtn.disabled = false;
}

function startQuiz() {
  if (!selectedLang) return;
  const info = QuizData.getLangInfo(selectedLang);
  Storage.saveQuizState({ lang: selectedLang, langName: info.name });
  window.location.href = 'quiz.html';
}

/* ── Set Nav Username ────────────────────────────────────── */
function setNavUser() {
  const user = Storage.getCurrentUser();
  const nameEl = document.getElementById('navUsername');
  const avatarEl = document.getElementById('navAvatar');
  if (nameEl && user)   nameEl.textContent   = user.username;
  if (avatarEl && user) avatarEl.textContent = user.username.charAt(0).toUpperCase();
}
