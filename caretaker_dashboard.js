// --- Caretaker Dashboard Specific Logic (V3 - Serene Style) ---
document.addEventListener('DOMContentLoaded', () => {
    // Auth check, Logout, Sidebar Active state are handled by caretaker_common.js
    
    if (!window.currentUser) {
        console.error("User not authenticated or common script failed.");
        return;
    }

    // --- 1. Set Date ---
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = today.toLocaleDateString(undefined, options);
    }

    // --- 2. Update Metric Placeholders (Dummy Data) ---
    // (You would fetch this based on the single patient)
    const updateMetric = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };
    updateMetric('heart-rate-value', '85');
    updateMetric('temp-value', '36.6');
    updateMetric('o2-value', '97');
    updateMetric('sugar-value', '105');
    updateMetric('tremor-value', '1.7');

    // --- 3. Initialize Chart.js ---
    const ctx = document.getElementById('healthChart');
    if (ctx) {
         try {
            new Chart(ctx, {
                type: 'line',
                data: {
                     labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                     datasets: [{
                        label: 'Patient Activity',
                        data: [75, 76, 74, 82, 88, 80, 83], // Dummy data
                        borderColor: '#3A86FF',
                        backgroundColor: 'rgba(58, 134, 255, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { y: { beginAtZero: false } },
                    plugins: { legend: { display: false } }
                }
            });
        } catch (e) {
            console.error("Error initializing chart:", e);
        }
    }

});