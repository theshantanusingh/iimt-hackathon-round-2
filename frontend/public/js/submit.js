// submit.js - Handles project submission with file upload

const API_BASE = 'http://localhost:5000/api';
const token = localStorage.getItem('token');

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/';
}

document.addEventListener('DOMContentLoaded', () => {
    const submitForm = document.querySelector('.submit-form');
    if (submitForm) {
        submitForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const taskTitle = document.getElementById('taskTitle').value;
            const files = document.getElementById('files').files;
            const githubLink = document.getElementById('githubLink').value;
            const demoLink = document.getElementById('demoLink').value;
            const additionalLink = document.getElementById('additionalLink').value;

            const formData = new FormData();
            formData.append('taskTitle', taskTitle);

            // Append files
            for (let i = 0; i < files.length; i++) {
                formData.append('files', files[i]);
            }

            // Collect links
            const links = [];
            if (githubLink) links.push(githubLink);
            if (demoLink) links.push(demoLink);
            if (additionalLink) links.push(additionalLink);

            links.forEach(link => formData.append('links', link));

            try {
                const response = await axios.post(`${API_BASE}/submissions/submit`, formData, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    }
                });
                alert('Submission successful!');
                window.location.href = '/dashboard';
            } catch (error) {
                console.error('Error submitting:', error);
                alert(error.response?.data?.message || 'Submission failed');
            }
        });
    }
});