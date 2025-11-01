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
    const user = JSON.parse(loggedInUser);
    const dashboardUrl = user.role === "patient" ? "patient_dashboard.html"
                       : user.role === "caretaker" ? "caretaker_dashboard.html"
                       : user.role === "doctor" ? "doctor_dashboard.html"
                       : "index.html"; // Fallback

    navAuthButtons.innerHTML = `
      <span style="color: #0D47A1; font-weight: 500; align-self: center;">Welcome, ${user.name}</span>
      <a href="${dashboardUrl}" class="btn-nav" style="background: #1976D2; color: white;">My Dashboard</a>
      <a href="#" class="btn-nav" id="logout-button">Log Out</a>
    `;
    // Add logout functionality only if the button exists
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default link behavior
            sessionStorage.removeItem('loggedInUser');
            window.location.reload();
        });
    }
  } else if (navAuthButtons) { // Check if navAuthButtons exists before setting default
    navAuthButtons.innerHTML = `
      <a href="login.html" class="btn-nav">Log In</a>
      <a href="signup.html" class="btn-nav">Sign Up</a>
    `;
  }

  // --- Sign Up Form Logic ---
  const signupForm = document.getElementById('signup-form');
  const errorMessage = document.getElementById('form-error-message');

  if (signupForm && errorMessage) { // Check if form elements exist
    signupForm.addEventListener('submit', (event) => {
      event.preventDefault(); // Stop the form from submitting normally

      // Clear previous errors
      errorMessage.style.display = 'none';
      errorMessage.textContent = '';

      const nameInput = document.getElementById('fullName');
      const emailInput = document.getElementById('email');
      const passwordInput = document.getElementById('password');
      const roleInput = document.querySelector('input[name="role"]:checked'); // Get the checked radio button

      // Basic null checks for elements
      if (!nameInput || !emailInput || !passwordInput || !roleInput) {
          console.error("One or more signup form input elements not found.");
          errorMessage.textContent = 'An unexpected error occurred. Please try again.';
          errorMessage.style.display = 'block';
          return;
      }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim().toLowerCase(); // Normalize email
      const password = passwordInput.value;
      const role = roleInput.value; // Get the value ('patient', 'caretaker', 'doctor')

      // 1. Basic Validation
       if (!name || !email || !password) {
            errorMessage.textContent = 'Please fill in all required fields.';
            errorMessage.style.display = 'block';
            return;
       }
      if (password.length < 8) {
        errorMessage.textContent = 'Password must be at least 8 characters long.';
        errorMessage.style.display = 'block';
        return;
      }
       // Simple email format check (not exhaustive)
       if (!/\S+@\S+\.\S+/.test(email)) {
           errorMessage.textContent = 'Please enter a valid email address.';
           errorMessage.style.display = 'block';
           return;
       }


      // 2. Get existing users from localStorage (or create empty array)
      let users = [];
      try {
          users = JSON.parse(localStorage.getItem('serenor_users') || '[]');
          if (!Array.isArray(users)) { // Ensure it's an array
              console.warn("localStorage 'serenor_users' was not an array. Resetting.");
              users = [];
          }
      } catch (e) {
          console.error("Error parsing users from localStorage:", e);
          // Handle potential corrupted data, maybe reset or notify user
          users = []; // Reset to empty array if parsing fails
      }


      // 3. Check if email already exists
      if (users.some(user => user.email === email)) {
        errorMessage.textContent = 'An account with this email already exists. Please log in.';
        errorMessage.style.display = 'block';
        return;
      }

      // 4. Add new user WITH ROLE
      const newUser = { name, email, password, role }; // Role is included
      users.push(newUser);

      // 5. Save updated user list back to localStorage
      try {
          localStorage.setItem('serenor_users', JSON.stringify(users));
      } catch (e) {
           console.error("Error saving users to localStorage:", e);
           errorMessage.textContent = 'Could not save account. Storage might be full or restricted.';
           errorMessage.style.display = 'block';
           return; // Stop execution if saving fails
      }


      // 6. Success! Redirect to login page
      alert('Account created successfully! Please log in.');
      window.location.href = 'login.html';
    });
  } else {
      // Only log error if we expect the form to be here
      if(window.location.pathname.endsWith('signup.html')) {
         console.error("Signup form or error message element not found.");
      }
  }

});