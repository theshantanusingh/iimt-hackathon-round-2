// auth.js - Handles authentication for login and register pages

const API_BASE = 'http://localhost:5000/api/auth';

async function login(teamName, password) {
    try {
        const response = await axios.post(`${API_BASE}/login`, { teamName, password });
        const { token, isAdmin } = response.data;
        localStorage.setItem('token', token);
        localStorage.setItem('isAdmin', isAdmin);
        window.location.href = '/dashboard';
    } catch (error) {
        alert(error.response?.data?.message || 'Login failed');
    }
}

async function register(teamName, members, password) {
    try {
        const response = await axios.post(`${API_BASE}/register`, { teamName, members, password });
        alert('Registration successful! Please login.');
        window.location.href = '/login';
    } catch (error) {
        alert(error.response?.data?.message || 'Registration failed');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('.login-form');
    const registerForm = document.querySelector('.register-form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const teamName = document.getElementById('teamName').value;
            const password = document.getElementById('password').value;
            login(teamName, password);
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const teamName = document.getElementById('teamName').value;
            const password = document.getElementById('password').value;
            const members = [];
            for (let i = 0; i < 4; i++) {
                const name = document.getElementById(`member${i+1}Name`).value;
                const email = document.getElementById(`member${i+1}Email`).value;
                if (name || email) {
                    members.push({ name, email });
                }
            }
            register(teamName, members, password);
        });
    }
});