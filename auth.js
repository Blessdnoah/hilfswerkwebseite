// Vordefinierte User (für Demo-Zwecke)
let predefinedUsers = JSON.parse(localStorage.getItem('allUsers')) || [
    { username: 'Hilfswerk-Administration', password: 'NoahBesterMannHWFR' }
];

// Speichere Users in localStorage
function saveUsers() {
    localStorage.setItem('allUsers', JSON.stringify(predefinedUsers));
}

// Aktueller User
let currentUser = JSON.parse(sessionStorage.getItem('currentUser')) || null;

// Login
function login(username, password) {
    const user = predefinedUsers.find(u => u.username === username);
    
    if (!user) {
        return { success: false, error: 'Benutzername nicht gefunden' };
    }
    
    if (user.password !== password) {
        return { success: false, error: 'Falsches Passwort' };
    }
    
    currentUser = {
        username: user.username,
        isGuest: false
    };
    
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    return { success: true };
}

// Gast Login
function loginAsGuest() {
    const guestNumber = Math.floor(Math.random() * 10000);
    
    currentUser = {
        username: 'Gast' + guestNumber,
        isGuest: true
    };
    
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    return { success: true };
}

// Prüfe ob User eingeloggt ist
function isLoggedIn() {
    return currentUser !== null;
}

// Aktuellen User abrufen
function getCurrentUser() {
    return currentUser;
}

// Logout
function logout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Theme Toggle Funktion
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.querySelector('.theme-icon');
    
    // Lade gespeichertes Theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
    }
    
    // Theme Toggle Event
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Admin Funktionen
function createNewUser(username, password) {
    if (predefinedUsers.find(u => u.username === username)) {
        return { success: false, error: 'Benutzername existiert bereits' };
    }
    
    if (password.length < 6) {
        return { success: false, error: 'Passwort muss mindestens 6 Zeichen haben' };
    }
    
    predefinedUsers.push({ username, password });
    saveUsers();
    
    return { success: true };
}

function getAllUsers() {
    return predefinedUsers;
}

function removeUser(username) {
    if (username === 'Hilfswerk-Administration') {
        return { success: false, error: 'Administrator kann nicht gelöscht werden' };
    }
    
    predefinedUsers = predefinedUsers.filter(u => u.username !== username);
    saveUsers();
    
    return { success: true };
}