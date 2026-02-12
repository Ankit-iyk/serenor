// --- Patient Dashboard Specific Logic (V3 - Green/Beige Theme) ---
document.addEventListener('DOMContentLoaded', () => {
    // Auth check, Logout, Sidebar Active state are handled by patient_common.js
    
    if (!window.currentUser) {
        console.error("User not authenticated or common script failed. Cannot load dashboard data.");
        return; 
    }
    
    const user = window.currentUser;

    // --- 1. Set Welcome Message & Date ---
    const greetElement = document.querySelector('.patient-header-bar .header-title h1');
    if (greetElement) {
        greetElement.textContent = `Health Overview`;
    }
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = today.toLocaleDateString(undefined, options);
    }
    
    // --- 2. Update Metric Placeholders (Dummy Data from image) ---
    const updateMetric = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };
    updateMetric('heart-rate-value', '84');
    updateMetric('temp-value', '36.7');
    updateMetric('o2-value', '98');
    updateMetric('sugar-value', '91');
    updateMetric('tremor-value', '1.0');

    // --- 3. Initialize Chart.js ---
    const ctx = document.getElementById('healthChart');
    if (ctx) {
        // Data from the screenshot
        const chartData = {
            labels: ['72', '74', '76', '78', '80', '82', '84', '86', '88'], // Placeholder X-axis
            datasets: [{
                label: 'Health Activity',
                data: [75, 76, 74, 79, 83, 88, 87, 83, 74], // Data points from graph
                borderColor: '#1E3561', // Navy Blue line
                backgroundColor: 'rgba(30, 53, 97, 0.1)', // Light navy fill
                borderWidth: 3,
                fill: true,
                tension: 0.4, // Smooth curves
                pointBackgroundColor: '#1E3561',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        };
        try {
            const healthChart = new Chart(ctx, {
                type: 'line',
                data: chartData,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 72,
                            max: 88,
                            grid: { color: '#f0f0f0' },
                            ticks: { color: '#777', padding: 10 }
                        },
                        x: {
                             grid: { display: false },
                             ticks: { color: '#777', padding: 10 }
                        }
                    },
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: '#1E3561',
                            titleColor: '#fff',
                            bodyColor: '#fff',
                            padding: 10,
                            cornerRadius: 6,
                            callbacks: {
                                label: function(context) {
                                    return `Activity: ${context.formattedValue}`;
                                }
                            }
                        }
                    }
                }
            });
        } catch (e) {
            console.error("Error initializing chart:", e);
        }
    }
});