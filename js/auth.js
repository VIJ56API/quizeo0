/* ============================================================
   auth.js — Login & Register Logic
============================================================ */

/* ── Helpers ─────────────────────────────────────────────── */
function showMsg(el, msg, type = 'error') {
  el.textContent = msg;
  el.className = `msg msg-${type} show`;
}
function hideMsg(el) { el.className = 'msg'; }
function setError(input) { input.classList.add('error'); }
function clearError(input) { input.classList.remove('error'); }

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/* ── Guard: redirect to login if not logged in ────────────── */
function requireAuth() {
  if (!Storage.isLoggedIn()) {
    window.location.href = 'index.html';
  }
}

/* ── Guard: redirect to dashboard if already logged in ─────── */
function requireGuest() {
  if (Storage.isLoggedIn()) {
    window.location.href = 'dashboard.html';
  }
}

/* ── REGISTER ────────────────────────────────────────────── */
function initRegister() {
  requireGuest();

  const form     = document.getElementById('registerForm');
  const msgBox   = document.getElementById('registerMsg');
  const btnText  = document.getElementById('registerBtnText');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username');
    const email    = document.getElementById('email');
    const password = document.getElementById('password');
    const confirm  = document.getElementById('confirmPassword');

    // Clear previous errors
    [username,email,password,confirm].forEach(clearError);
    hideMsg(msgBox);

    let valid = true;

    if (!username.value.trim() || username.value.trim().length < 2) {
      setError(username);
      showMsg(msgBox, 'Username must be at least 2 characters.'); valid = false;
    } else if (!validateEmail(email.value)) {
      setError(email);
      showMsg(msgBox, 'Please enter a valid email address.'); valid = false;
    } else if (Storage.isEmailTaken(email.value.trim())) {
      setError(email);
      showMsg(msgBox, 'An account with this email already exists.'); valid = false;
    } else if (password.value.length < 6) {
      setError(password);
      showMsg(msgBox, 'Password must be at least 6 characters.'); valid = false;
    } else if (password.value !== confirm.value) {
      setError(confirm);
      showMsg(msgBox, 'Passwords do not match.'); valid = false;
    }

    if (!valid) return;

    // Simulate loading
    btnText.textContent = 'Creating Account…';
    setTimeout(() => {
      Storage.saveUser({
        username: username.value.trim(),
        email:    email.value.trim().toLowerCase(),
        password: password.value,
      });
      showMsg(msgBox, '🎉 Account created! Redirecting to login…', 'success');
      setTimeout(() => window.location.href = 'index.html', 1500);
    }, 700);
  });
}

/* ── LOGIN ───────────────────────────────────────────────── */
function initLogin() {
  requireGuest();

  // Seed a demo user if none exist
  if (Storage.getUsers().length === 0) {
    Storage.saveUser({ username: 'Surya', email: 'surya@gmail.com', password: '123456' });
  }

  const form    = document.getElementById('loginForm');
  const msgBox  = document.getElementById('loginMsg');
  const btnText = document.getElementById('loginBtnText');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const email    = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');

    [email, password].forEach(clearError);
    hideMsg(msgBox);

    let valid = true;
    if (!validateEmail(email.value)) {
      setError(email); showMsg(msgBox, 'Please enter a valid email.'); valid = false;
    } else if (!password.value) {
      setError(password); showMsg(msgBox, 'Please enter your password.'); valid = false;
    }
    if (!valid) return;

    btnText.textContent = 'Signing In…';

    setTimeout(() => {
      const user = Storage.findUserByEmail(email.value.trim());
      if (!user || user.password !== password.value) {
        setError(email); setError(password);
        showMsg(msgBox, 'Invalid email or password. Please try again.');
        btnText.textContent = 'Sign In';
        return;
      }
      Storage.login(user);
      window.location.href = 'dashboard.html';
    }, 700);
  });
}

/* ── LOGOUT ──────────────────────────────────────────────── */
function logout() {
  Storage.logout();
  window.location.href = 'index.html';
}
