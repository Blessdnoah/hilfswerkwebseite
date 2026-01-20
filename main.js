document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    initThemeToggle();
    
    // Prüfe ob bereits eingeloggt
    if (isLoggedIn()) {
        window.location.href = 'dashboard.html';
        return;
    }
    
    const loginForm = document.getElementById('login-form');
    const guestBtn = document.getElementById('guest-btn');
    
    // Login Form Submit
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorMsg = document.getElementById('error-message');
        
        const result = login(username, password);
        
        if (result.success) {
            window.location.href = 'dashboard.html';
        } else {
            errorMsg.textContent = result.error;
            errorMsg.classList.remove('hidden');
        }
    });
    
    // Gast Button
    guestBtn.addEventListener('click', function() {
        loginAsGuest();
        window.location.href = 'dashboard.html';
    });
});