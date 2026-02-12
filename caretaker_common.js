// --- Shared Caretaker Dashboard Logic (V3 - Serene Style, Single-Patient) ---
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. AUTHENTICATION GUARD ---
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    let user;

    if (loggedInUser) {
        try {
            user = JSON.parse(loggedInUser);
            if (!user || user.role !== 'caretaker') {
                alert('Access denied. This page is for caretakers only.');
                window.location.href = 'login.html';
                return;
            }
            window.currentUser = user;
        } catch (e) {
            console.error("Error parsing user data:", e);
            sessionStorage.removeItem('loggedInUser');
            alert('Session error. Please log in again.');
            window.location.href = 'login.html';
            return;
        }
    } else {
        alert('You must be logged in to view this page.');
        window.location.href = 'login.html';
        return;
    }

    // --- 2. POPULATE SHARED USER INFO ---
    const sidebarName = document.getElementById('caretaker-sidebar-name');
    if (sidebarName && user) {
        sidebarName.textContent = user.name;
    }
    const welcomeGreet = document.getElementById('caretaker-welcome-greet');
     if (welcomeGreet && user) {
        welcomeGreet.textContent = `Good Morning, ${user.name.split(' ')[0]}!`;
    }
    
    // --- 3. LOGOUT BUTTON ---
    const logoutButton = document.getElementById('caretaker-logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('loggedInUser');
            alert("You have been logged out.");
            window.location.href = 'login.html';
        });
    }

    // --- 4. SIDEBAR ACTIVE STATE (for separate pages) ---
    try {
        const currentPage = window.location.pathname.split('/').pop() || 'caretaker_dashboard.html';
        const sidebarLinks = document.querySelectorAll('.patient-sidebar-nav a'); // Re-using patient class

        sidebarLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref) {
                const linkPage = linkHref.split('/').pop();
                link.classList.remove('active');
                if (linkPage === currentPage) {
                    link.classList.add('active');
                }
            }
        });
    } catch (e) {
        console.error("Error setting sidebar active state:", e);
    }

    // --- 5. Mobile Sidebar Toggle ---
    const sidebar = document.getElementById('caretaker-sidebar');
    const mobileToggle = document.getElementById('mobile-caretaker-nav-toggle');
    const mainContent = document.querySelector('.patient-main-content'); // Re-using patient class

    if (sidebar && mobileToggle) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('active');
        });
        
        if (mainContent) {
            mainContent.addEventListener('click', () => {
                if (window.innerWidth <= 768 && sidebar.classList.contains('active')) {
                    sidebar.classList.remove('active');
                }
            });
        }
    }
});