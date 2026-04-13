// script.js - Interactive Tracking and Graph Data

document.addEventListener('DOMContentLoaded', () => {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    
    // 1. Load saved checkbox states from LocalStorage
    checkboxes.forEach((checkbox, index) => {
        const isChecked = localStorage.getItem(`shift-task-${index}`) === 'true';
        checkbox.checked = isChecked;

        // 2. Save state whenever a checkbox is clicked
        checkbox.addEventListener('change', () => {
            localStorage.setItem(`shift-task-${index}`, checkbox.checked);
            updateDailyGraph(); // Refresh graph data if you are using the Chart.js version
        });
    });

    // 3. Logic to calculate "Done" vs "Pending" hours for your daily graphs
    function updateDailyGraph() {
        // This function can be expanded if you want the chart to 
        // update colors based on completed tasks.
        console.log("Progress updated and saved to local memory.");
    }
});

/**
 * 4. PDF Export Functionality
 * This allows you to generate a new PDF from your edited web layout.
 */
function downloadPDF() {
    window.print(); 
    // Since the CSS is optimized for @media print, 
    // this will give you an exact replica PDF.
}