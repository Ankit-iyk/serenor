// --- Shared Doctor Dashboard Logic ---
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. AUTHENTICATION GUARD ---
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    let user;

    if (loggedInUser) {
        user = JSON.parse(loggedInUser);
        // Ensure only doctors can access these pages
        if (user.role !== 'doctor') {
            alert('Access denied. This area is for doctors only.');
            window.location.href = 'login.html'; // Redirect non-doctors
            return;
        }
        // Store user info globally for this session if needed elsewhere
        window.currentUser = user;

    } else {
        alert('You must be logged in to view the doctor dashboard.');
        window.location.href = 'login.html';
        return;
    }

    // --- 2. LOGOUT BUTTON ---
    const logoutButton = document.getElementById('doctor-logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('loggedInUser');
            // Optionally remove other session data related to viewed patient
            sessionStorage.removeItem('selectedPatientId');
            sessionStorage.removeItem('selectedPatientName');

            alert("You have been logged out.");
            window.location.href = 'login.html'; // Redirect to login page
        });
    }

    // --- 3. SIDEBAR ACTIVE STATE ---
    const currentPage = window.location.pathname.split('/').pop();
    const sidebarLinks = document.querySelectorAll('.doctor-sidebar-nav a');

    sidebarLinks.forEach(link => {
        const linkPage = link.getAttribute('href')?.split('/').pop(); // Use optional chaining
        link.classList.remove('active');
        // Simple check: make 'doctor_dashboard.html' active by default
        if (linkPage === currentPage || (currentPage === 'doctor_dashboard.html' && link.getAttribute('data-tooltip') === 'Dashboard')) {
             link.classList.add('active');
        }
        // Add more sophisticated logic if needed for section links later
    });

    // --- 4. Mobile Sidebar Toggle ---
    const sidebar = document.getElementById('doctor-sidebar');
    const mobileToggle = document.getElementById('mobile-doctor-nav-toggle');
    if(sidebar && mobileToggle){
        // Ensure toggle button is displayed on mobile (CSS might hide it initially)
        if (window.innerWidth <= 768) {
            mobileToggle.style.display = 'block';
        }
        window.addEventListener('resize', () => {
             if (window.innerWidth <= 768) {
                mobileToggle.style.display = 'block';
            } else {
                 mobileToggle.style.display = 'none';
                 sidebar.classList.remove('active'); // Ensure sidebar isn't stuck open on resize
            }
        });

        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
        // Optional: Close on click outside
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('active') && !sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        });
    }

});