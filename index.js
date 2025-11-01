document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Nav Logic ---
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.querySelector('.mobile-nav-toggle');

  if (navToggle && navMenu) { // Check if elements exist
    navToggle.addEventListener('click', () => {
      const isVisible = navMenu.getAttribute('data-visible') === 'true';
      navMenu.setAttribute('data-visible', isVisible ? 'false' : 'true');
      navToggle.setAttribute('aria-expanded', !isVisible);
    });
  } else {
      console.warn("Mobile navigation elements not found on this page.");
  }


  // --- Auth State Logic ---
  const navAuthButtons = document.getElementById('nav-auth-buttons');
  const loggedInUser = sessionStorage.getItem('loggedInUser');

  if (loggedInUser && navAuthButtons) { // Check if navAuthButtons exists
    try {
        const user = JSON.parse(loggedInUser);

        // Check if user object and role property exist
        if (user && user.role) {
            // Determine the correct dashboard URL based on the user's role
            let dashboardUrl = 'index.html'; // Default fallback
            if (user.role === "patient") {
                dashboardUrl = "patient_dashboard.html";
            } else if (user.role === "caretaker") {
                dashboardUrl = "caretaker_dashboard.html";
            } else if (user.role === "doctor") {
                dashboardUrl = "doctor_dashboard.html";
            } else {
                 console.warn("Logged in user has unknown role:", user.role);
            }

            // Update the header buttons for logged-in user
            navAuthButtons.innerHTML = `
              <span style="color: #0D47A1; font-weight: 500; align-self: center;">Welcome, ${user.name || 'User'}</span>
              <a href="${dashboardUrl}" class="btn-nav" style="background: #1976D2; color: white;">My Dashboard</a>
              <a href="#" class="btn-nav" id="logout-button">Log Out</a>
            `;

            // Add logout functionality
            const logoutButton = document.getElementById('logout-button');
            if (logoutButton) {
                logoutButton.addEventListener('click', (e) => {
                    e.preventDefault(); // Prevent default link behavior
                    sessionStorage.removeItem('loggedInUser');
                    // Optionally clear other session data
                    window.location.reload(); // Reload the page to update header
                });
            }
        } else {
             console.error("User data in sessionStorage is invalid or missing role:", user);
             // Clear potentially corrupt data and show default buttons
             sessionStorage.removeItem('loggedInUser');
             navAuthButtons.innerHTML = `
                <a href="login.html" class="btn-nav">Log In</a>
                <a href="signup.html" class="btn-nav">Sign Up</a>
             `;
        }

    } catch (e) {
        console.error("Error parsing user data from sessionStorage:", e);
        // Clear potentially corrupt data and show default buttons
        sessionStorage.removeItem('loggedInUser');
         if (navAuthButtons) {
            navAuthButtons.innerHTML = `
                <a href="login.html" class="btn-nav">Log In</a>
                <a href="signup.html" class="btn-nav">Sign Up</a>
            `;
         }
    }
  } else if (navAuthButtons) { // Check if navAuthButtons exists before setting default
    // If not logged in, show Log In/Sign Up buttons
    navAuthButtons.innerHTML = `
      <a href="login.html" class="btn-nav">Log In</a>
      <a href="signup.html" class="btn-nav">Sign Up</a>
    `;
  } else {
       console.warn("Auth button container '#nav-auth-buttons' not found.");
  }

});