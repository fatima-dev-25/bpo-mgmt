document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    const loginText = document.getElementById('loginText');
    const loginSpinner = document.getElementById('loginSpinner');
    
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        errorMessage.style.display = 'none';
        loginText.style.display = 'none';
        loginSpinner.style.display = 'inline-block';
        
        try {
            const response = await ApiService.login(username, password);
            
            localStorage.setItem('token', response.token);
            localStorage.setItem('role', response.role);
            localStorage.setItem('userId', response.userId);
            localStorage.setItem('userName', response.name);
            
            const dashboardMap = {
                'ADMIN': 'dashboard-admin.html',
                'MANAGER': 'dashboard-manager.html',
                'EMPLOYEE': 'dashboard-employee.html'
            };
            
            window.location.href = dashboardMap[response.role];
        } catch (error) {
            errorMessage.textContent = error.message || 'Invalid credentials';
            errorMessage.style.display = 'block';
            loginText.style.display = 'inline';
            loginSpinner.style.display = 'none';
        }
    });
});

function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}
