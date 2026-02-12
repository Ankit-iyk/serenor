// --- Shared Patient Dashboard Logic (V3 - Green/Beige Theme) ---
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. AUTHENTICATION GUARD ---
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    let user;

    if (loggedInUser) {
        try {
            user = JSON.parse(loggedInUser);
            if (!user || user.role !== 'patient') {
                alert('Access denied. This page is for patients only.');
                window.location.href = 'login.html';
                return;
            }
            window.currentUser = user; // Make user info globally available
        } catch (e) {
            console.error("Error parsing user data from sessionStorage:", e);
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
    
    // --- 2. LOGOUT BUTTON ---
    const logoutButton = document.getElementById('patient-logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('loggedInUser');
            alert("You have been logged out.");
            window.location.href = 'login.html';
        });
    }

    // --- 3. SIDEBAR ACTIVE STATE ---
    try {
        const currentPage = window.location.pathname.split('/').pop() || 'patient_dashboard.html';
        const sidebarLinks = document.querySelectorAll('.patient-sidebar-nav a'); 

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

    // --- 4. SOS Button (Shared) ---
    const sosButton = document.getElementById('sos-button');
     if(sosButton) {
        sosButton.addEventListener('click', (e) => {
            e.preventDefault();
            const confirmSOS = confirm("Are you sure you want to trigger an SOS alert? This will notify your emergency contacts.");
            if (confirmSOS) {
                 alert('SOS Alert Triggered! Contacts are being notified.');
            }
        });
     }

    // --- 5. Mobile Sidebar Toggle ---
    const sidebar = document.getElementById('patient-sidebar');
    const mobileToggle = document.getElementById('mobile-patient-nav-toggle');
    const mainContent = document.querySelector('.patient-main-content'); 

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