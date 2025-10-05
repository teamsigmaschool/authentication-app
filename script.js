const formTitle = document.getElementById('form-title');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const submitButton = document.getElementById('submit');
const toggleLink = document.getElementById('toggle-link');

function toggleAuth() {
  const isLogin = formTitle.textContent === 'Login';
  formTitle.textContent = isLogin ? 'Sign Up' : 'Login';
  submitButton.textContent = isLogin ? 'Sign Up' : 'Login';
  toggleLink.textContent = isLogin ? 'Login' : 'Sign Up';
  document.getElementById('confirm-password-container').style.display = isLogin
    ? 'block'
    : 'none';
}

submitButton.addEventListener('click', handleSubmit);
toggleLink.addEventListener('click', toggleAuth);

function login(username, password) {
  const user = users.find(
    (user) => user.username === username && user.password === password
  );
  alert(user ? '✅ Login successful!' : '❌ User not found.');
}

const users = [];

function signUp(username, password, confirmPassword) {
  if (password !== confirmPassword) return alert('❌ Passwords do not match.');
  users.push({ username, password });
  alert('🎉 Sign up successful! You can now log in.');
  toggleAuth();
}

function handleSubmit() {
  const isLoginForm = formTitle.textContent === 'Login';
  const username = usernameInput.value;
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  if (isLoginForm) {
    login(username, password);
  } else {
    signUp(username, password, confirmPassword);
  }
}
