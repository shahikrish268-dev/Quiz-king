function switchPanel(to) {
  const signin = document.getElementById('signinPanel');
  const signup = document.getElementById('signupPanel');
  const heading = document.getElementById('leftHeading');
  const sub = document.getElementById('leftSub');

  if (to === 'signup') {
    signin.classList.remove('active');
    signup.classList.add('active');
    heading.textContent = 'Join the kingdom today.';
    sub.textContent = 'Create your account and\nstart quizzing for free';
  } else {
    signup.classList.remove('active');
    signin.classList.add('active');
    heading.innerHTML = 'Master your mind,<br>one question at a time.';
    sub.innerHTML = 'Sign in to continue<br>your quiz journey';
  }
}

function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(inputId, errId, show) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (show) {
    input.classList.add('error-field');
    err.classList.add('show');
  } else {
    input.classList.remove('error-field');
    err.classList.remove('show');
  }
  return !show;
}

async function handleSignIn() {
  const email = document.getElementById('signinEmail').value.trim();
  const pass  = document.getElementById('signinPassword').value;

  // ... your existing validation ...

  const res  = await fetch('login.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: pass })
  });
  const data = await res.json();

  if (data.success) {
    showToast('✓ ' + data.message);
    setTimeout(() => window.location.href = 'dashboard.php', 1500);
  } else {
    showToast('✗ ' + data.message);
  }
}

async function handleSignUp() {
  const first = document.getElementById('firstName').value.trim();
  const last  = document.getElementById('lastName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass  = document.getElementById('signupPassword').value;

  // ... your existing validation ...

  const res  = await fetch('register.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ first_name: first, last_name: last, email, password: pass })
  });
  const data = await res.json();

  if (data.success) {
    showToast('🎉 ' + data.message);
    setTimeout(() => switchPanel('signin'), 1800);
  } else {
    showToast('✗ ' + data.message);
  }
}

function updateStrength() {
  const pass = document.getElementById('signupPassword').value;
  const bars = [
    document.getElementById('s1'), 
    document.getElementById('s2'),
    document.getElementById('s3'), 
    document.getElementById('s4')
  ];
  const label = document.getElementById('strengthLabel');

  let score = 0;
  if (pass.length >= 8) score++;
  if (/[A-Z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score++;

  const colors = ['#e53e3e', '#f6ad55', '#68d391', '#3cbb9e'];
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  
  bars.forEach((b, i) => b.style.background = i < score ? colors[score - 1] : '#e5e7eb');
  
  label.textContent = pass.length > 0 ? labels[score - 1] || '' : '';
  label.style.color = pass.length > 0 ? colors[score - 1] : '';
}