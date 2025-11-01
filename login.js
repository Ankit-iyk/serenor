document.addEventListener('DOMContentLoaded', () => {
  // --- Role Selection Logic ---
  const roleRadios = document.querySelectorAll('input[name="role"]');
  const caretakerField = document.getElementById('caretaker-field');
  const doctorField = document.getElementById('doctor-field');
  const patientIdInput = document.getElementById('patient-id');
  const patientSelect = document.getElementById('patient-select-login');

  roleRadios.forEach(radio => {
    radio.addEventListener('change', (event) => {
      const selectedRole = event.target.value;
      // Hide all conditional fields first
      if (caretakerField) caretakerField.style.display = 'none';
      if (doctorField) doctorField.style.display = 'none';
      // Clear potentially sensitive inputs when role changes
      if (patientIdInput) patientIdInput.value = '';
      if (patientSelect) patientSelect.innerHTML = '<option value="">-- Select Patient --</option>'; // Reset dropdown

      // Show the relevant field
      if (selectedRole === 'caretaker' && caretakerField) {
        caretakerField.style.display = 'block';
      } else if (selectedRole === 'doctor' && doctorField) {
        doctorField.style.display = 'block';
        // In a real app, you'd fetch the patient list for this doctor here
        // For demo, adding dummy patients:
        loadDummyPatientsForDoctor(patientSelect);
      }
    });
  });

  // Function to load dummy patients (replace with actual API call)
  function loadDummyPatientsForDoctor(selectElement) {
      // Simulate fetching patient list based on doctor's credentials (not implemented here)
      const dummyPatients = [
          { id: 'pat123', name: 'Alice Johnson' },
          { id: 'pat456', name: 'Bob Williams' },
          { id: 'pat789', name: 'Charlie Brown' },
      ];
      selectElement.innerHTML = '<option value="">-- Select Patient --</option>'; // Clear previous
      dummyPatients.forEach(patient => {
          const option = document.createElement('option');
          option.value = patient.id; // Store ID as value
          option.textContent = patient.name; // Display name
          selectElement.appendChild(option);
      });
  }


  // --- Login Form Submission Logic ---
  const loginForm = document.getElementById('login-form');
  const errorMessage = document.getElementById('form-error-message');

  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();

      errorMessage.style.display = 'none';
      errorMessage.textContent = '';

      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const selectedRoleOnForm = document.querySelector('input[name="role"]:checked').value;

      // Validate conditional fields if needed
      let caretakerPatientId = null;
      let doctorSelectedPatientId = null;
      let doctorSelectedPatientName = null; // Store name for dashboard

      if (selectedRoleOnForm === 'caretaker' && caretakerField.style.display === 'block') {
          caretakerPatientId = patientIdInput.value.trim();
          if (!caretakerPatientId) {
              errorMessage.textContent = 'Please enter the Patient Name or ID to monitor.';
              errorMessage.style.display = 'block';
              return;
          }
      } else if (selectedRoleOnForm === 'doctor' && doctorField.style.display === 'block') {
          doctorSelectedPatientId = patientSelect.value;
          if (!doctorSelectedPatientId) {
              errorMessage.textContent = 'Please select a patient to view.';
              errorMessage.style.display = 'block';
              return;
          }
           // Get selected patient's name for display
          doctorSelectedPatientName = patientSelect.options[patientSelect.selectedIndex].text;
      }


      const users = JSON.parse(localStorage.getItem('serenor_users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        // Check if the role stored matches the role selected on the form
        if (user.role !== selectedRoleOnForm) {
            errorMessage.textContent = `Login failed. Your account is registered as a ${user.role}, not a ${selectedRoleOnForm}.`;
            errorMessage.style.display = 'block';
            return;
        }

        // Store basic user info
        const userInfoToStore = {
            name: user.name,
            email: user.email,
            role: user.role
        };

        // Store extra info based on role for dashboard use
        if (user.role === 'caretaker') {
            userInfoToStore.monitoringPatientId = caretakerPatientId; // Store which patient they are viewing
        } else if (user.role === 'doctor') {
            userInfoToStore.viewingPatientId = doctorSelectedPatientId;
            userInfoToStore.viewingPatientName = doctorSelectedPatientName; // Store name too
        }

        sessionStorage.setItem('loggedInUser', JSON.stringify(userInfoToStore));

        alert('Login successful! Welcome back.');

        // Redirect based on the VALIDATED role
        switch (user.role) {
          case 'patient':
            window.location.href = 'patient_dashboard.html';
            break;
          case 'caretaker':
            window.location.href = 'caretaker_dashboard.html';
            break;
          case 'doctor':
            window.location.href = 'doctor_dashboard.html';
            break;
          default:
            console.error("Unknown user role after login:", user.role);
            window.location.href = 'index.html'; // Fallback to home
        }

      } else {
        errorMessage.textContent = 'Invalid email or password. Please try again.';
        errorMessage.style.display = 'block';
      }
    });
  } else {
      console.error("Could not find the login form with ID 'login-form'.");
  }
});

// Note: No header auth buttons logic needed on the login page itself.