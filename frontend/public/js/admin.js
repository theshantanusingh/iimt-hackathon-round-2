// admin.js - Handles admin panel functionality

const API_BASE = 'http://localhost:5000/api';
const token = localStorage.getItem('token');

async function loadSubmissions() {
    try {
        const response = await axios.get(`${API_BASE}/admin/pending-submissions`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = response.data;
        const tbody = document.getElementById('submissions-body');
        tbody.innerHTML = '';

        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No pending submissions.</td></tr>';
            return;
        }

        data.forEach(submission => {
            const row = document.createElement('tr');
            const submittedDate = new Date(submission.submittedAt).toLocaleDateString();
            row.innerHTML = `
                <td>${submission.team.teamName}</td>
                <td>${submission.taskTitle}</td>
                <td>${submittedDate}</td>
                <td>
                  <button class="btn approve-btn" onclick="approveSubmission('${submission._id}')">Approve</button>
                  <button class="btn reject-btn" onclick="rejectSubmission('${submission._id}')">Reject</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading submissions:', error);
        document.getElementById('submissions-body').innerHTML =
            '<tr><td colspan="4" style="text-align: center; color: #ff6b6b;">Error loading submissions.</td></tr>';
    }
}

async function approveSubmission(id) {
    try {
        const response = await axios.put(`${API_BASE}/admin/approve/${id}`, {}, {
            headers: { Authorization: `Bearer ${token}` }
        });
        alert('Submission approved!');
        loadSubmissions();
    } catch (error) {
        console.error('Error:', error);
        alert('Error approving submission');
    }
}

async function rejectSubmission(id) {
    try {
        const response = await axios.put(`${API_BASE}/admin/reject/${id}`, {}, {
            headers: { Authorization: `Bearer ${token}` }
        });
        alert('Submission rejected!');
        loadSubmissions();
    } catch (error) {
        console.error('Error:', error);
        alert('Error rejecting submission');
    }
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/';
}

document.addEventListener('DOMContentLoaded', loadSubmissions);