// --- Patient Dashboard Specific Logic ---
document.addEventListener('DOMContentLoaded', () => {
    // NOTE: Auth check, Logout, Sidebar Active state, SOS are handled by patient_common.js
    // currentUser should be available from patient_common.js if logged in

    if (!window.currentUser) {
        console.error("User not authenticated or common script failed. Cannot load dashboard data.");
        // Optionally display an error message on the page
        return; // Stop if authentication failed in common script
    }

    // --- 1. Set Current Date ---
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        try {
            dateElement.textContent = today.toLocaleDateString(undefined, options); // Use browser's locale
        } catch (e) {
            console.error("Error formatting date:", e);
            dateElement.textContent = today.toDateString(); // Fallback
        }
    } else {
        console.warn("Current date element not found.");
    }

    // --- 2. Update Metric Placeholders (Dummy Data) ---
    // Function to update a metric card safely
    const updateMetric = (id, value) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        } else {
            console.warn(`Metric element with ID '${id}' not found.`);
        }
    };

    // Simulate fetching data - replace with actual API calls
    updateMetric('heart-rate-value', Math.floor(Math.random() * 20 + 70)); // Example: 70-90 bpm
    updateMetric('temp-value', (Math.random() * 1 + 36.5).toFixed(1)); // Example: 36.5-37.5 °C
    updateMetric('o2-value', Math.floor(Math.random() * 3 + 96)); // Example: 96-99 %
    updateMetric('sugar-value', Math.floor(Math.random() * 30 + 80)); // Example: 80-110 mg/dL
    updateMetric('tremor-value', (Math.random() * 1 + 1).toFixed(1)); // Example: 1.0-2.0 Hz
    // Add logic to update status tags based on values if needed


    // --- 3. Initialize Chart.js ---
    const ctx = document.getElementById('healthChart');
    const placeholderText = document.getElementById('chart-placeholder-text');
    let healthChartInstance = null; // To store the chart instance

    // Function to update or create the chart
    function renderHealthChart(filter = 'week') {
         if (!ctx) {
             console.warn("Canvas element for chart not found.");
             if (placeholderText) {
                 placeholderText.textContent = "Chart canvas not found.";
                 placeholderText.style.display = 'block';
             }
             return;
         }
         if (placeholderText) placeholderText.style.display = 'none'; // Hide placeholder


        // Simulate fetching data based on filter
        let chartLabels, chartDataPoints;
        if (filter === 'day') {
            chartLabels = ['6am', '9am', '12pm', '3pm', '6pm', '9pm'];
            chartDataPoints = chartLabels.map(() => Math.floor(Math.random() * 20 + 70));
        } else if (filter === 'month') {
             chartLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
             chartDataPoints = chartLabels.map(() => Math.floor(Math.random() * 25 + 65));
        } else { // Default to week
            chartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            chartDataPoints = chartLabels.map(() => Math.floor(Math.random() * 20 + 70));
        }

        const chartData = {
            labels: chartLabels,
            datasets: [{
                label: 'Heart Rate Trend', // Change label based on data if needed
                data: chartDataPoints,
                borderColor: '#1E3561', // Navy
                backgroundColor: 'rgba(30, 53, 97, 0.1)', // Light navy fill
                borderWidth: 2,
                fill: true,
                tension: 0.4 // Smooth curves
            }]
        };

        const chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false,
                    grid: { color: '#eee' },
                    ticks: { color: '#555' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#555' }
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1E3561',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 10,
                    cornerRadius: 6
                }
            },
            animation: { duration: 600, easing: 'easeOutQuart' }
        };

        // If chart exists, update it; otherwise, create it
        if (healthChartInstance) {
            healthChartInstance.data = chartData;
            healthChartInstance.options = chartOptions; // Update options if they change
            healthChartInstance.update();
        } else {
             try {
                healthChartInstance = new Chart(ctx, {
                    type: 'line',
                    data: chartData,
                    options: chartOptions
                });
            } catch (error) {
                 console.error("Error initializing Chart.js:", error);
                 if (placeholderText) {
                     placeholderText.textContent = "Error loading chart.";
                     placeholderText.style.display = 'block';
                 }
            }
        }
    }

    // Initial chart render
    renderHealthChart();

    // Add filter functionality
    const filterDropdown = document.getElementById('graph-filter');
    if (filterDropdown) {
        filterDropdown.addEventListener('change', (e) => {
            const selectedValue = e.target.value;
            console.log(`Chart filter changed to: ${selectedValue}. Updating chart...`);
            renderHealthChart(selectedValue);
        });
    } else {
        console.warn("Graph filter dropdown not found.");
    }

});