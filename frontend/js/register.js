document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const errorMessage = document.getElementById('errorMessage');
    const registerText = document.getElementById('registerText');
    const registerSpinner = document.getElementById('registerSpinner');
    
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form values
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const department = document.getElementById('department').value;
        const designation = document.getElementById('designation').value.trim();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const role = document.getElementById('role').value;
        
        // Validation
        errorMessage.style.display = 'none';
        
        if (password !== confirmPassword) {
            errorMessage.textContent = 'Passwords do not match';
            errorMessage.style.display = 'block';
            return;
        }
        
        if (password.length < 6) {
            errorMessage.textContent = 'Password must be at least 6 characters';
            errorMessage.style.display = 'block';
            return;
        }
        
        if (username.length < 4) {
            errorMessage.textContent = 'Username must be at least 4 characters';
            errorMessage.style.display = 'block';
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errorMessage.textContent = 'Please enter a valid email address';
            errorMessage.style.display = 'block';
            return;
        }
        
        // Show loading state
        registerText.style.display = 'none';
        registerSpinner.style.display = 'inline-block';
        
        try {
            const response = await ApiService.register({
                firstName,
                lastName,
                email,
                phone,
                department,
                designation,
                username,
                password,
                role
            });
            
            // Store user data
            localStorage.setItem('token', response.token);
            localStorage.setItem('role', response.role);
            localStorage.setItem('userId', response.userId);
            localStorage.setItem('userName', response.name);
            
            // Show success message
            showSuccessMessage('Registration successful! Redirecting...');
            
            // Redirect based on role after 1.5 seconds
            setTimeout(() => {
                const dashboardMap = {
                    'ADMIN': 'dashboard-admin.html',
                    'MANAGER': 'dashboard-manager.html',
                    'EMPLOYEE': 'dashboard-employee.html'
                };
                
                window.location.href = dashboardMap[response.role];
            }, 1500);
            
        } catch (error) {
            errorMessage.textContent = error.message || 'Registration failed. Please try again.';
            errorMessage.style.display = 'block';
            registerText.style.display = 'inline';
            registerSpinner.style.display = 'none';
        }
    });
});

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        background: #38a169;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        margin-bottom: 15px;
        text-align: center;
        font-weight: 500;
    `;
    successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    
    const form = document.getElementById('registerForm');
    form.insertBefore(successDiv, form.firstChild);
}
