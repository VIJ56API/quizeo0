# Quizo Pro 🎯

A professional Quiz Application built with HTML, CSS, and JavaScript.

## Features
- 🔐 User Authentication (Register / Login / Logout)
- 🌐 7 Programming Languages: C, Python, Java, CSS, HTML, JavaScript, PHP
- 🔀 Randomized questions every round (12 questions per language, 10 shown)
- 📊 Real-time score tracking
- 🏆 Personal best records stored in LocalStorage
- 📱 Fully responsive design

## Project Structure
```
quiz-app/
├── index.html         ← Login Page
├── register.html      ← Register Page
├── dashboard.html     ← Dashboard + Language Selection
├── quiz.html          ← Quiz Questions
├── result.html        ← Result Screen
├── css/
│   ├── style.css      ← Global styles + CSS variables
│   ├── auth.css       ← Login & Register styles
│   └── quiz.css       ← Dashboard, Quiz & Result styles
├── js/
│   ├── storage.js     ← LocalStorage helpers
│   ├── data.js        ← All quiz questions
│   ├── auth.js        ← Login/Register logic
│   ├── quiz.js        ← Quiz flow & navigation
│   └── result.js      ← Score display logic
└── assets/
    ├── images/
    └── icons/
```

## How to Run
Simply open `index.html` in your browser — no server required!

## Demo Account
- Email: `surya@gmail.com`
- Password: `123456`

## Tech Stack
HTML5 · CSS3 (Custom Properties) · Vanilla JavaScript · LocalStorage API
