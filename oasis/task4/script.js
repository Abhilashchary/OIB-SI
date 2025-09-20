document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loginContainer = document.getElementById('login-container');
    const registerContainer = document.getElementById('register-container');
    const showRegisterLink = document.getElementById('show-register');
    const showLoginLink = document.getElementById('show-login');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const loginUsernameInput = document.getElementById('login-username');
    const loginPasswordInput = document.getElementById('login-password');
    const registerUsernameInput = document.getElementById('register-username');
    const registerPasswordInput = document.getElementById('register-password');
    const securePage = document.getElementById('secure-page');
    const welcomeUsername = document.getElementById('welcome-username');
    const logoutBtn = document.getElementById('logout-btn');

    // Event Listeners for UI toggling
    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginContainer.classList.add('hidden');
        registerContainer.classList.remove('hidden');
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        registerContainer.classList.add('hidden');
        loginContainer.classList.remove('hidden');
    });

    // Form submission handlers
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleRegister();
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin();
    });

    logoutBtn.addEventListener('click', () => {
        logoutUser();
    });

    // --- Core Functions ---

    function handleRegister() {
        const username = registerUsernameInput.value.trim();
        const password = registerPasswordInput.value.trim();

        if (getUser(username)) {
            alert('Username already exists. Please choose a different one.');
            return;
        }

        const newUser = { username, password };
        saveUser(newUser);

        alert('Registration successful! You can now log in.');
        registerContainer.classList.add('hidden');
        loginContainer.classList.remove('hidden');
        registerForm.reset();
    }

    function handleLogin() {
        const username = loginUsernameInput.value.trim();
        const password = loginPasswordInput.value.trim();

        const user = getUser(username);

        if (user && user.password === password) {
            sessionStorage.setItem('loggedInUser', username);
            showSecurePage(username);
        } else {
            alert('Invalid username or password.');
        }
    }

    function logoutUser() {
        sessionStorage.removeItem('loggedInUser');
        securePage.classList.add('hidden');
        loginContainer.classList.remove('hidden');
        loginForm.reset();
    }

    function showSecurePage(username) {
        loginContainer.classList.add('hidden');
        registerContainer.classList.add('hidden');
        securePage.classList.remove('hidden');
        welcomeUsername.textContent = username;
    }

    function checkLoginStatus() {
        const loggedInUser = sessionStorage.getItem('loggedInUser');
        if (loggedInUser) {
            showSecurePage(loggedInUser);
        }
    }

    // --- Local Storage Functions (Simulated Database) ---

    function getUser(username) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        return users.find(user => user.username === username) || null;
    }

    function saveUser(user) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
    }

    // Initial check on page load
    checkLoginStatus();
});