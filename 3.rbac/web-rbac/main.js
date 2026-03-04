const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// DOM Elements
const loginSection = document.getElementById('login-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const userRoleBadge = document.getElementById('user-role-badge');
const displayUsername = document.getElementById('display-username');
const profileDetails = document.getElementById('profile-details');
const resultDisplay = document.getElementById('result-display');
const toast = document.getElementById('toast');

/**
 * Show toast message
 */
function showToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast ${type}`;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

/**
 * Update UI state based on authentication
 */
function updateUI(user) {
  if (user) {
    loginSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
    displayUsername.textContent = user.username;
    userRoleBadge.textContent = user.role || 'user';
    userRoleBadge.className = `badge ${user.role === 'admin' ? 'btn-red' : 'btn-blue'}`;
    
    // Auto-populate profile details
    profileDetails.innerHTML = `
      <p><strong>Username:</strong> ${user.username}</p>
      <p><strong>Role:</strong> ${user.role || 'user'}</p>
      <p><strong>Status:</strong> <span style="color: #22c55e">Authenticated</span></p>
    `;
  } else {
    loginSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
    profileDetails.innerHTML = '<p>No data fetched yet.</p>';
    resultDisplay.innerHTML = '<span class="placeholder">Results will appear here...</span>';
  }
}

/**
 * Handle Login
 */
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = usernameInput.value;
  const password = passwordInput.value;

  try {
    const response = await fetch(`${API_URL}/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
      // Crucial for cookie-based session
      credentials: 'include'
    });

    const data = await response.json();

    if (response.ok) {
      showToast('Login successful!');
      updateUI(data); // In your new backend, 'data' is the user object
    } else {
      showToast(data.message || 'Login failed', 'error');
    }
  } catch (err) {
    showToast('Network error', 'error');
    console.error(err);
  }
});

/**
 * Handle Logout
 */
logoutBtn.addEventListener('click', async () => {
  try {
    await fetch(`${API_URL}/user/logout`, { method: 'POST', credentials: 'include' });
    updateUI(null);
    showToast('Logged out');
  } catch (err) {
    showToast('Logout failed', 'error');
  }
});

/**
 * Test API Endpoints
 */
document.querySelectorAll('.api-btn').forEach(button => {
  button.addEventListener('click', async () => {
    const endpoint = button.getAttribute('data-endpoint');
    resultDisplay.innerHTML = `<span class="placeholder">Testing ${endpoint}...</span>`;

    try {
      const response = await fetch(`${API_URL}${endpoint}`, { credentials: 'include' });
      const data = await response.json();
      
      const statusColor = response.ok ? '#22c55e' : '#ef4444';
      resultDisplay.innerHTML = `
<div style="color: ${statusColor}; font-weight: bold; margin-bottom: 8px;">Status: ${response.status} ${response.statusText}</div>
<code>${JSON.stringify(data, null, 2)}</code>`;

      if (endpoint === '/profile' && response.ok) {
        profileDetails.innerHTML = `
          <p><strong>Username:</strong> ${data.username}</p>
          <p><strong>Role:</strong> ${data.role}</p>
        `;
      }
    } catch (err) {
      resultDisplay.innerHTML = `<span style="color: #ef4444">Error: ${err.message}</span>`;
    }
  });
});

/**
 * Check session on load
 */
(async function checkSession() {
  try {
    // We don't have a /profile yet in the new user router, but /admin or others could work
    // For now, let's keep it minimal
    console.log('Session check on load is pending backend profile endpoint');
  } catch (err) {
    console.log('No active session');
  }
})();
