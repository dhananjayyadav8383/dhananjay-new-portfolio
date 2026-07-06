const LS_KEY = 'portfolio_is_logged_in';
const LS_USER = 'portfolio_user';

function setYear(){
  const el = document.getElementById('year');
  if (el) el.textContent = String(new Date().getFullYear());
}

function getLoggedIn(){
  return localStorage.getItem(LS_KEY) === 'true';
}

function getUser(){
  return localStorage.getItem(LS_USER) || '';
}

function showToast(message){
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  document.body.appendChild(t);

  setTimeout(() => {
    t.remove();
  }, 2200);
}

function setupLoginPage(){
  const loginBox = document.getElementById('loginBox');
  const logoutBox = document.getElementById('logoutBox');
  const who = document.getElementById('who');
  const loginBtn = document.getElementById('loginBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const clearBtn = document.getElementById('clearBtn');

  if (!loginBox || !logoutBox) return;

  const isLoggedIn = getLoggedIn();
  if (isLoggedIn){
    loginBox.hidden = true;
    logoutBox.hidden = false;
    who.textContent = getUser() || 'Guest';
  } else {
    loginBox.hidden = false;
    logoutBox.hidden = true;
  }

  loginBtn?.addEventListener('click', () => {
    const username = (document.getElementById('username')?.value || '').trim() || 'Guest';
    localStorage.setItem(LS_KEY, 'true');
    localStorage.setItem(LS_USER, username);
    who.textContent = username;
    loginBox.hidden = true;
    logoutBox.hidden = false;
    showToast('Logged in successfully');
  });

  logoutBtn?.addEventListener('click', () => {
    localStorage.setItem(LS_KEY, 'false');
    localStorage.removeItem(LS_USER);
    loginBox.hidden = false;
    logoutBox.hidden = true;
    showToast('Logged out');
  });

  clearBtn?.addEventListener('click', () => {
    localStorage.removeItem(LS_KEY);
    localStorage.removeItem(LS_USER);
    loginBox.hidden = false;
    logoutBox.hidden = true;
    showToast('Cleared');
  });
}

function setupNavLoginLabel(){
  const link = document.getElementById('navLoginLink');
  if (!link) return;

  if (getLoggedIn()){
    link.textContent = 'Account';
    link.href = './login.html';
  } else {
    link.textContent = 'Login';
    link.href = './login.html';
  }
}

function init(){
  setYear();
  setupLoginPage();
  setupNavLoginLabel();
}

window.showToast = showToast;
window.addEventListener('DOMContentLoaded', init);

