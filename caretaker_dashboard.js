document.addEventListener('DOMContentLoaded', () => {

    // --- 1. AUTHENTICATION GUARD ---
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    let user;

    if (loggedInUser) {
        user = JSON.parse(loggedInUser);
        // Ensure only caretakers can access
        if (!user || user.role !== 'caretaker') {
            alert('Access denied. This page is for caretakers only.');
            window.location.href = 'login.html'; // Redirect
            return;
        }
        // Store globally if needed by other logic
        window.currentUser = user;
    } else {
        alert('You must be logged in to view the caretaker dashboard.');
        window.location.href = 'login.html';
        return;
    }

    // --- 2. POPULATE USER INFO ---
    const welcomeMessageElement = document.getElementById('caretaker-welcome-message');
    if (welcomeMessageElement) {
        welcomeMessageElement.textContent = user.name || 'Caretaker'; // Use actual name
    }
    // You might load the patient selector options here based on the caretaker's associated patients
    const patientSelector = document.getElementById('caretaker-patient-selector');
    if (patientSelector) {
        // Example: Load patients (replace with actual fetch)
        const patients = [ {id: 'pat123', name: 'Alice Johnson'}, {id: 'pat456', name: 'Bob Williams'} ];
        patientSelector.innerHTML = '<option value="all">All Patients</option>'; // Reset
        patients.forEach(p => {
             const opt = document.createElement('option');
             opt.value = p.id;
             opt.textContent = p.name;
             // Maybe pre-select based on sessionStorage if needed
             if (user.monitoringPatientId === p.id) { // Check if we stored this at login
                 opt.selected = true;
             }
             patientSelector.appendChild(opt);
        });
        // Add event listener to handle patient switching
        patientSelector.addEventListener('change', (e)=>{
            const selectedPatientId = e.target.value;
            alert(`Switching view to patient ID: ${selectedPatientId}. (Data needs to be reloaded)`);
            // Add logic here to fetch and update cards/charts for the selected patient
        });
    }


    // --- 3. MOBILE MENU TOGGLE ---
    const sidebar = document.getElementById('caretaker-sidebar');
    const menuToggle = document.getElementById('caretaker-mobile-menu-toggle');

    // Function to handle showing/hiding toggle based on screen size
    const handleMobileToggleDisplay = () => {
         if (menuToggle) {
             if (window.innerWidth <= 768) {
                // Mobile header takes care of display, just need to manage sidebar state
            } else {
                 if (sidebar) sidebar.classList.remove('active'); // Ensure sidebar isn't stuck open on resize
            }
         }
    };

    if (menuToggle && sidebar) {
        handleMobileToggleDisplay(); // Initial check
        window.addEventListener('resize', handleMobileToggleDisplay); // Check on resize

        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && sidebar.classList.contains('active') && !sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        });
    }

    // --- 4. LOGOUT BUTTON ---
    const logoutButton = document.getElementById('caretaker-logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('loggedInUser');
            // Remove any other relevant session data
            window.location.href = 'index.html'; // Redirect to homepage
        });
    }

    // --- 5. FEATURE PLACEHOLDERS (Add actual logic) ---
     document.querySelectorAll('.btn-resolve').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Resolving alert... (Update backend)');
            e.target.closest('.alert-item').style.opacity = '0.6'; // Visually mark resolved
            e.target.remove(); // Remove button
        });
    });

    const addNoteBtn = document.querySelector('.care-log-card .btn-primary');
    const careLogTextarea = document.querySelector('.care-log-card textarea');
    if(addNoteBtn && careLogTextarea) {
        addNoteBtn.addEventListener('click', () => {
             const note = careLogTextarea.value.trim();
             const patient = document.getElementById('care-log-patient').value;
             if(note && patient) {
                 alert(`Adding note for patient ${patient}: "${note}"`);
                 careLogTextarea.value = '';
                 // Send to backend
             } else {
                 alert('Please select a patient and enter a note.');
             }
        });
    }
     // Add more event listeners for other interactive elements (reports, chat, etc.)
     console.log("Caretaker dashboard JS loaded.");
});