// Authentication configuration
const ADMIN_PASSWORD = 'admin123'; // Change this to your desired password

// Check if user is authenticated
function isAuthenticated() {
    const session = localStorage.getItem('portfolio_session');
    if (!session) return false;
    
    try {
        const sessionData = JSON.parse(session);
        const now = new Date().getTime();
        // Session expires after 24 hours
        if (now - sessionData.timestamp > 24 * 60 * 60 * 1000) {
            localStorage.removeItem('portfolio_session');
            return false;
        }
        return true;
    } catch (e) {
        return false;
    }
}

// Create session
function createSession() {
    const sessionData = {
        timestamp: new Date().getTime(),
        authenticated: true
    };
    localStorage.setItem('portfolio_session', JSON.stringify(sessionData));
}

// Clear session (logout)
function clearSession() {
    localStorage.removeItem('portfolio_session');
}

// Handle login form
if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('login-error');
        
        if (password === ADMIN_PASSWORD) {
            createSession();
            window.location.href = 'admin.html';
        } else {
            errorDiv.textContent = 'Incorrect password. Please try again.';
            errorDiv.style.display = 'block';
            document.getElementById('password').value = '';
        }
    });
}

// Handle logout
if (document.getElementById('logout-btn')) {
    document.getElementById('logout-btn').addEventListener('click', function(e) {
        e.preventDefault();
        clearSession();
        window.location.href = 'login.html';
    });
}

// Protect admin page
if (window.location.pathname.includes('admin.html')) {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
    }
}



