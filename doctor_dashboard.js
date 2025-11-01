// --- Doctor Dashboard Specific Logic ---
document.addEventListener('DOMContentLoaded', () => {
    // Auth check, Logout, Sidebar Active state are handled by doctor_common.js
    // currentUser should be available from doctor_common.js if logged in

    if (!window.currentUser) {
        console.error("User not authenticated or common script failed.");
        return; // Stop if authentication failed
    }

    // --- 1. Set Current Date ---
    const dateElement = document.getElementById('current-date-doctor');
    if (dateElement) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = today.toLocaleDateString('en-US', options);
    }

    // --- 2. Patient Selector Logic ---
    const patientSelector = document.getElementById('doctor-patient-selector');
    const loggedInUserData = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const initiallySelectedPatientId = loggedInUserData?.viewingPatientId; // Get patient selected at login
    const initiallySelectedPatientName = loggedInUserData?.viewingPatientName; // Get name

    // Function to load patients (replace with actual API call)
    function loadPatientsForDoctor(selectorElement) {
        // Simulate fetching patients associated with the logged-in doctor
        const dummyPatients = [
            { id: 'pat123', name: 'Alice Johnson' },
            { id: 'pat456', name: 'Bob Williams' },
            { id: 'pat789', name: 'Charlie Brown' },
            // Add more patients associated with this doctor
        ];
        selectorElement.innerHTML = '<option value="">-- Select Patient --</option>'; // Clear previous
        dummyPatients.forEach(patient => {
            const option = document.createElement('option');
            option.value = patient.id;
            option.textContent = patient.name;
            // Pre-select the patient chosen during login
            if (patient.id === initiallySelectedPatientId) {
                option.selected = true;
            }
            selectorElement.appendChild(option);
        });
    }

    if (patientSelector) {
        loadPatientsForDoctor(patientSelector); // Load patients into dropdown

        // Load data for the initially selected patient
        if (initiallySelectedPatientId) {
            loadPatientData(initiallySelectedPatientId, initiallySelectedPatientName);
        } else if (patientSelector.options.length > 1) {
            // If no patient was selected at login, but there are patients, select the first one
            patientSelector.selectedIndex = 1;
            loadPatientData(patientSelector.value, patientSelector.options[1].text);
        }


        // Add event listener to reload data when selection changes
        patientSelector.addEventListener('change', (event) => {
            const selectedId = event.target.value;
            const selectedName = event.target.options[event.target.selectedIndex].text;
            if (selectedId) {
                console.log(`Switching view to patient: ${selectedName} (ID: ${selectedId})`);
                // Store the newly selected patient for persistence across reloads (optional)
                loggedInUserData.viewingPatientId = selectedId;
                loggedInUserData.viewingPatientName = selectedName;
                sessionStorage.setItem('loggedInUser', JSON.stringify(loggedInUserData));

                loadPatientData(selectedId, selectedName);
            }
        });
    }

    // --- 3. Function to Load Patient Data (Replace with API calls) ---
    function loadPatientData(patientId, patientName) {
        console.log(`Loading data for ${patientName} (ID: ${patientId})`);
        // Simulate fetching data for this patientId
        // Update Vitals Cards
        document.getElementById('doc-heart-rate').textContent = Math.floor(Math.random() * 20 + 70); // 70-90
        document.getElementById('doc-temp').textContent = (Math.random() * 1 + 36.5).toFixed(1); // 36.5-37.5
        document.getElementById('doc-sugar').textContent = Math.floor(Math.random() * 30 + 80); // 80-110
        document.getElementById('doc-o2').textContent = Math.floor(Math.random() * 3 + 96); // 96-99
        document.getElementById('doc-tremor').textContent = (Math.random() * 1 + 1).toFixed(1); // 1.0-2.0 Hz

        // Update Improvement Lists (Dummy data)
        const improvedList = document.getElementById('improved-list');
        const attentionList = document.getElementById('attention-list');
        if (improvedList) improvedList.innerHTML = `<li><span class="metric-name">Tremor stability</span> <span class="metric-change change-positive">+${Math.floor(Math.random()*10+5)}%</span></li>`;
        if (attentionList) attentionList.innerHTML = `<li><span class="metric-name">O₂ drops during sleep</span> <span class="metric-change change-negative">-${Math.floor(Math.random()*3+1)}% avg</span></li>`;

        // Update Chart (Dummy data)
        updateDoctorChart(patientId);
    }

    // --- 4. Initialize & Update Chart.js ---
    let doctorChartInstance = null; // Store chart instance globally
    const chartCanvas = document.getElementById('doctorHealthChart');
    const chartPlaceholder = document.getElementById('doc-chart-placeholder');

    function updateDoctorChart(patientId, timeFilter = 'week', metric = 'Heart Rate') {
         if (!chartCanvas) {
             console.error("Chart canvas not found for doctor");
             if(chartPlaceholder) chartPlaceholder.style.display = 'block';
             return;
         }
         if(chartPlaceholder) chartPlaceholder.style.display = 'none'; // Hide placeholder

        // Simulate fetching chart data based on patientId, filter, metric
        const dummyLabels = timeFilter === 'week' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['W1', 'W2', 'W3', 'W4'];
        const dummyData = dummyLabels.map(() => Math.floor(Math.random() * 30 + 60)); // Random data

        const chartData = {
            labels: dummyLabels,
            datasets: [{
                label: `${metric} Trend (${patientId})`, // Include patient ID for debug
                data: dummyData,
                borderColor: '#1E3561',
                backgroundColor: 'rgba(30, 53, 97, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.3
            }]
        };

        if (doctorChartInstance) {
            // Update existing chart
            doctorChartInstance.data = chartData;
            doctorChartInstance.options.plugins.title.text = `${metric} Trend`; // Update title if needed
            doctorChartInstance.update();
        } else {
            // Create new chart
            const ctx = chartCanvas.getContext('2d');
             try {
                doctorChartInstance = new Chart(ctx, {
                    type: 'line',
                    data: chartData,
                    options: {
                         responsive: true,
                         maintainAspectRatio: false,
                         scales: { y: { beginAtZero: false } },
                         plugins: {
                            legend: { display: false },
                            title: { display: true, text: `${metric} Trend` } // Add a title
                         }
                    }
                });
            } catch (error) {
                 console.error("Error initializing doctor chart:", error);
                 if(chartPlaceholder) {
                     chartPlaceholder.textContent = "Error loading chart.";
                     chartPlaceholder.style.display = 'block';
                 }
            }
        }
    }

    // Initial chart load is handled after patient selection logic completes.

    // Add listeners for tabs and filter dropdown
    const graphTabs = document.querySelectorAll('.doctor-graph-tabs .tab-button');
    const graphFilter = document.getElementById('graph-filter-doc');
    const graphTitle = document.getElementById('graph-title-doc');

    graphTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            graphTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const metric = tab.textContent; // Get metric name from tab text
            if(graphTitle) graphTitle.textContent = `${metric} Trend`;
            const currentFilter = graphFilter ? graphFilter.value : 'week';
            const currentPatientId = patientSelector ? patientSelector.value : null;
            if(currentPatientId) updateDoctorChart(currentPatientId, currentFilter, metric);
        });
    });

    if (graphFilter && patientSelector) {
        graphFilter.addEventListener('change', () => {
             const activeTab = document.querySelector('.doctor-graph-tabs .tab-button.active');
             const metric = activeTab ? activeTab.textContent : 'Heart Rate';
             const currentFilter = graphFilter.value;
             const currentPatientId = patientSelector.value;
             if(currentPatientId) updateDoctorChart(currentPatientId, currentFilter, metric);
        });
    }

});