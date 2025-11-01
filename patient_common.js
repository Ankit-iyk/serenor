// --- Shared Patient Dashboard Logic ---
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. AUTHENTICATION GUARD ---
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    let user;

    if (loggedInUser) {
        try {
            user = JSON.parse(loggedInUser);
            // Ensure only patients can access these pages
            if (!user || user.role !== 'patient') {
                alert('Access denied. This area is for patients only.');
                window.location.href = 'login.html'; // Redirect non-patients
                return;
            }
            // Make user info available globally if needed by specific page scripts
            window.currentUser = user;
        } catch (e) {
            console.error("Error parsing user data from sessionStorage:", e);
            sessionStorage.removeItem('loggedInUser'); // Clear corrupted data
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
            // Optionally remove other session data
            alert("You have been logged out.");
            window.location.href = 'login.html'; // Redirect to login page
        });
    } else {
        console.warn("Logout button not found.");
    }

    // --- 3. SIDEBAR ACTIVE STATE ---
    try {
        const currentPage = window.location.pathname.split('/').pop() || 'patient_dashboard.html'; // Default to dashboard if path is '/'
        const sidebarLinks = document.querySelectorAll('.patient-sidebar-nav a');

        sidebarLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref) {
                const linkPage = linkHref.split('/').pop();
                link.classList.remove('active'); // Remove active from all first
                // Add active class if the link's target page matches the current page
                if (linkPage === currentPage) {
                    link.classList.add('active');
                }
            }
        });
    } catch (e) {
        console.error("Error setting sidebar active state:", e);
    }


    // --- 4. SOS Button (Shared across pages) ---
    const sosButton = document.getElementById('sos-button');
     if(sosButton) {
        sosButton.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default if it's a link/button
            // Add a confirmation for safety
            const confirmSOS = confirm("Are you sure you want to trigger an SOS alert? This will notify your caretaker/emergency contacts.");
            if (confirmSOS) {
                 alert('SOS Alert Triggered! (Functionality to notify contacts would be here).');
                 // In a real app: Send notification via Firebase Cloud Messaging, SMS API etc.
                 // Log the event with timestamp and user details.
            }
        });
     } else {
         console.warn("SOS button not found.");
     }

    // --- 5. Mobile Sidebar Toggle ---
    const sidebar = document.getElementById('patient-sidebar');
    const mobileToggle = document.getElementById('mobile-patient-nav-toggle');

    // Function to handle showing/hiding toggle based on screen size
    const handleMobileToggleDisplay = () => {
         if (mobileToggle) {
             if (window.innerWidth <= 768) {
                mobileToggle.style.display = 'block';
            } else {
                 mobileToggle.style.display = 'none';
                 if (sidebar) sidebar.classList.remove('active'); // Ensure sidebar isn't stuck open on resize
            }
         }
    };

    if(sidebar && mobileToggle){
        // Initial check
        handleMobileToggleDisplay();
        // Check on resize
        window.addEventListener('resize', handleMobileToggleDisplay);

        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
        // Close on click outside
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('active') && !sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        });
    } else {
         console.warn("Sidebar or mobile toggle button not found.");
    }

});