document.addEventListener('DOMContentLoaded', function() {
    // Toggle password visibility
    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const input = document.getElementById(targetId);
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // Password strength indicator
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const strengthBar = document.querySelector('.strength-bar');
            const strengthText = document.querySelector('.strength-text');
            
            if (strengthBar && strengthText) {
                const strength = checkPasswordStrength(this.value);
                strengthBar.style.width = `${strength.percentage}%`;
                strengthBar.style.backgroundColor = strength.color;
                strengthText.textContent = strength.text;
            }
        });
    }

    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;
            
            // TODO: Replace with actual API call
            console.log('Login attempt:', { email, remember });
            
            // Simulate API call
            setTimeout(() => {
                // For demo purposes, redirect to dashboard on any login
                window.location.href = 'dashboard.html';
            }, 1000);
        });
    }

    // Registration form submission
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const userType = document.querySelector('input[name="userType"]:checked').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            // TODO: Replace with actual API call
            console.log('Registration attempt:', { 
                firstName, 
                lastName, 
                email, 
                userType 
            });
            
            // Simulate API call and redirect to login
            setTimeout(() => {
                alert('Registration successful! Please log in.');
                window.location.href = 'login.html';
            }, 1000);
        });
    }

    // Forgot password functionality
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            const email = prompt('Please enter your email address:');
            if (email) {
                // TODO: Implement password reset logic
                alert(`Password reset link has been sent to ${email}`);
            }
        });
    }
});

// Password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    const minLength = 8;
    
    // Length check
    if (password.length >= minLength) strength++;
    
    // Contains numbers
    if (/\d/.test(password)) strength++;
    
    // Contains lowercase and uppercase
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    
    // Contains special characters
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    // Calculate strength percentage
    const percentage = (strength / 4) * 100;
    
    // Return strength information
    if (password.length === 0) {
        return {
            percentage: 0,
            color: '#ddd',
            text: ''
        };
    } else if (strength <= 1) {
        return {
            percentage: 25,
            color: '#ff4444',
            text: 'Weak'
        };
    } else if (strength <= 2) {
        return {
            percentage: 50,
            color: '#ffbb33',
            text: 'Moderate'
        };
    } else if (strength <= 3) {
        return {
            percentage: 75,
            color: '#00C851',
            text: 'Strong'
        };
    } else {
        return {
            percentage: 100,
            color: '#00C851',
            text: 'Very Strong'
        };
    }
}
