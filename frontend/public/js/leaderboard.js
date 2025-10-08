// leaderboard.js - Handles leaderboard fetching and display

const API_BASE = 'http://localhost:5000/api';

async function loadLeaderboard() {
    try {
        console.log('Loading leaderboard...');
        const response = await axios.get(`${API_BASE}/leaderboard`);
        console.log('Leaderboard response:', response);
        const data = response.data;
        console.log('Leaderboard data:', data);
        const tbody = document.getElementById('leaderboard-body');
        tbody.innerHTML = '';

        if (data.length === 0) {
            console.log('No leaderboard data available');
            tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No approved submissions yet.</td></tr>';
            return;
        }

        data.forEach((entry, index) => {
            console.log(`Entry ${index + 1}:`, entry);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${entry.teamName}</td>
                <td>${entry.members.map(m => m.name).join(', ')}</td>
                <td>${entry.totalPoints}</td>
            `;
            tbody.appendChild(row);
        });
        console.log('Leaderboard loaded successfully');
    } catch (error) {
        console.error('Error loading leaderboard:', error);
        console.error('Error details:', error.response?.data || error.message);
        document.getElementById('leaderboard-body').innerHTML =
            '<tr><td colspan="4" style="text-align: center; color: #ff6b6b;">Error loading leaderboard. Check console for details.</td></tr>';
    }
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/';
}

document.addEventListener('DOMContentLoaded', loadLeaderboard);