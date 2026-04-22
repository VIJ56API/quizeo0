/* ============================================================
   storage.js — LocalStorage Helper Functions
============================================================ */

const Storage = {

  /* ── Keys ─────────────────────────────────────────────── */
  KEYS: {
    USERS:        'qm_users',
    SESSION:      'qm_session',
    CURRENT_USER: 'qm_current_user',
    QUIZ_STATE:   'qm_quiz_state',
    QUIZ_RESULT:  'qm_quiz_result',
    STATS:        'qm_stats',
  },

  /* ── Generic Get / Set / Remove ──────────────────────── */
  get(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch { return false; }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  /* ── User Management ──────────────────────────────────── */
  getUsers() {
    return this.get(this.KEYS.USERS) || [];
  },

  saveUser(user) {
    const users = this.getUsers();
    users.push(user);
    return this.set(this.KEYS.USERS, users);
  },

  findUserByEmail(email) {
    return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  isEmailTaken(email) {
    return !!this.findUserByEmail(email);
  },

  /* ── Session Management ───────────────────────────────── */
  login(user) {
    this.set(this.KEYS.SESSION,      true);
    this.set(this.KEYS.CURRENT_USER, { email: user.email, username: user.username });
  },

  logout() {
    this.remove(this.KEYS.SESSION);
    this.remove(this.KEYS.CURRENT_USER);
    this.remove(this.KEYS.QUIZ_STATE);
  },

  isLoggedIn() {
    return this.get(this.KEYS.SESSION) === true;
  },

  getCurrentUser() {
    return this.get(this.KEYS.CURRENT_USER);
  },

  /* ── Quiz State ───────────────────────────────────────── */
  saveQuizState(state) {
    this.set(this.KEYS.QUIZ_STATE, state);
  },

  getQuizState() {
    return this.get(this.KEYS.QUIZ_STATE);
  },

  clearQuizState() {
    this.remove(this.KEYS.QUIZ_STATE);
  },

  /* ── Quiz Result ──────────────────────────────────────── */
  saveResult(result) {
    this.set(this.KEYS.QUIZ_RESULT, result);
    // Update cumulative stats
    const stats = this.getStats();
    stats.totalQuizzes   = (stats.totalQuizzes   || 0) + 1;
    stats.totalCorrect   = (stats.totalCorrect   || 0) + result.correct;
    stats.totalQuestions = (stats.totalQuestions || 0) + result.total;
    stats.bestScore      = Math.max(stats.bestScore || 0, result.percentage);
    this.set(this.KEYS.STATS, stats);
  },

  getResult() {
    return this.get(this.KEYS.QUIZ_RESULT);
  },

  /* ── Stats ────────────────────────────────────────────── */
  getStats() {
    return this.get(this.KEYS.STATS) || {
      totalQuizzes: 0, totalCorrect: 0, totalQuestions: 0, bestScore: 0
    };
  },
};
