document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    initThemeToggle();
    
    // Prüfe ob User eingeloggt ist
    if (!isLoggedIn()) {
        window.location.href = 'index.html';
        return;
    }
    
    const user = getCurrentUser();
    
    // Prüfe ob User Admin ist
    if (user.username !== 'Hilfswerk-Administration') {
        alert('Zugriff verweigert! Nur für Administratoren.');
        window.location.href = 'dashboard.html';
        return;
    }

    if (user.username !== 'PeterSnijders') {
    alert('Zugriff verweigert! Nur für Administratoren.');
    window.location.href = 'dashboard.html';
    return;
    }
    
    // Zeige Username
    document.getElementById('nav-username').textContent = user.username;
    
    // Lade User-Liste
    loadUsersList();
    
    // Create User Form
    const createForm = document.getElementById('create-user-form');
    createForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('new-username').value;
        const password = document.getElementById('new-password').value;
        const errorMsg = document.getElementById('create-error');
        const successMsg = document.getElementById('create-success');
        
        errorMsg.classList.add('hidden');
        successMsg.classList.add('hidden');
        
        const result = createNewUser(username, password);
        
        if (result.success) {
            successMsg.textContent = 'Account erfolgreich erstellt!';
            successMsg.classList.remove('hidden');
            createForm.reset();
            loadUsersList();
        } else {
            errorMsg.textContent = result.error;
            errorMsg.classList.remove('hidden');
        }
    });
    
    // Back Button
    document.getElementById('back-btn').addEventListener('click', function() {
        window.location.href = 'dashboard.html';
    });
    
    // Logout Button
    document.getElementById('logout-btn').addEventListener('click', logout);
});

// Lade und zeige alle User
function loadUsersList() {
    const usersList = document.getElementById('users-list');
    const users = getAllUsers();
    
    if (users.length === 0) {
        usersList.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">Keine Benutzer vorhanden</p>';
        return;
    }
    
    usersList.innerHTML = users.map(user => `
        <div class="user-item">
            <div class="user-info">
                <span class="username">${user.username}</span>
                ${user.username === 'Hilfswerk-Administration' ? '<span class="role"><span class="admin-badge">ADMINISTRATOR</span></span>' : ''}
            </div>
            <button class="delete-btn" onclick="deleteUser('${user.username}')" ${user.username === 'Hilfswerk-Administration' ? 'disabled title="Administrator kann nicht gelöscht werden"' : ''}>
                Löschen
            </button>
        </div>
    `).join('');
}

// User löschen
function deleteUser(username) {
    if (username === 'Hilfswerk-Administration') {
        alert('Administrator kann nicht gelöscht werden!');
        return;
    }
    
    if (confirm(`Benutzer "${username}" wirklich löschen?`)) {
        const result = removeUser(username);
        if (result.success) {
            loadUsersList();
        } else {
            alert('Fehler beim Löschen: ' + result.error);
        }
    }
}