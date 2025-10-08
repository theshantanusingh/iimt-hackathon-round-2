// dashboard.js - Handles dashboard loading

const API_BASE = 'http://localhost:5000/api';
const token = localStorage.getItem('token');

// Function to decode JWT (simple decode, no verification)
function decodeToken(token) {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload;
    } catch (e) {
        return null;
    }
}

async function loadDashboard() {
    const payload = decodeToken(token);
    if (payload) {
        document.getElementById('team-info').innerHTML = `
            <p><strong>Team Name:</strong> ${payload.teamName}</p>
            <p><strong>Members:</strong> [Team members info not available]</p>
        `;
    }

    try {
        const response = await axios.get(`${API_BASE}/submissions/my-submissions`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = response.data;
        const submissionsDiv = document.getElementById('submissions-list');

        if (data.length === 0) {
            submissionsDiv.innerHTML = '<p>No submissions yet. <a href="/submit">Submit your first project!</a></p>';
            return;
        }

        let html = '<ul>';
        data.forEach(sub => {
            html += `<li><strong>${sub.taskTitle}</strong> - Status: ${sub.status} (${new Date(sub.submittedAt).toLocaleDateString()})</li>`;
        });
        html += '</ul>';
        submissionsDiv.innerHTML = html;

    } catch (error) {
        console.error('Error loading dashboard:', error);
        document.getElementById('team-info').innerHTML = '<p style="color: #ff6b6b;">Error loading team info.</p>';
        document.getElementById('submissions-list').innerHTML = '<p style="color: #ff6b6b;">Error loading submissions.</p>';
    }
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/';
}

document.addEventListener('DOMContentLoaded', loadDashboard);