document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    initThemeToggle();
    
    // Prüfe ob User eingeloggt ist
    if (!isLoggedIn()) {
        window.location.href = 'index.html';
        return;
    }
    
    const user = getCurrentUser();
    
    // Zeige User-Informationen
    document.getElementById('nav-username').textContent = user.username;
    document.getElementById('username-display').textContent = user.username;
    
    const userTypeDisplay = document.getElementById('user-type-display');
    if (user.isGuest) {
        userTypeDisplay.textContent = '👤 Du bist als Gast angemeldet';
        userTypeDisplay.style.color = '#f59e0b';
    } else {
        userTypeDisplay.textContent = '✓ Angemeldet mit vollem Account';
        userTypeDisplay.style.color = '#10b981';
    }
    
    // Logout Button
    document.getElementById('logout-btn').addEventListener('click', logout);
    
    // Admin Card - nur für Hilfswerk-Administration sichtbar
    const adminCard = document.getElementById('admin-card');
    if (user.username === 'Hilfswerk-Administration') {
        adminCard.style.display = 'block';
        adminCard.addEventListener('click', function() {
            window.location.href = 'admin.html';
        });
    } else {
        adminCard.style.display = 'none';
    }
});