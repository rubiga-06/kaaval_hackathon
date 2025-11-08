document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const dateRangeBtn = document.getElementById('dateRangeBtn');
    const dateRangeText = document.getElementById('dateRangeText');
    const applyFiltersBtn = document.querySelector('.btn-apply-filters');
    const resetFiltersBtn = document.querySelector('.btn-reset-filters');
    const exportBtn = document.querySelector('.btn-export');
    const viewOptions = document.querySelectorAll('.view-option');
    const statsCards = document.querySelectorAll('.stats-card');
    
    // Initialize date range picker
    if (dateRangeBtn) {
        // Using flatpickr for date range selection (make sure to include flatpickr in your project)
        const dateRangePicker = flatpickr(dateRangeBtn, {
            mode: 'range',
            dateFormat: 'M j, Y',
            onOpen: function(selectedDates, dateStr, instance) {
                // Add custom classes to the calendar
                const calendar = instance.calendarContainer;
                calendar.classList.add('custom-datepicker');
            },
            onChange: function(selectedDates, dateStr, instance) {
                if (selectedDates.length === 2) {
                    const startDate = instance.formatDate(selectedDates[0], 'M j, Y');
                    const endDate = instance.formatDate(selectedDates[1], 'M j, Y');
                    dateRangeText.textContent = `${startDate} - ${endDate}`;
                }
            }
        });
        
        // Set default date range (last 30 days)
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);
        dateRangePicker.setDate([startDate, endDate]);
        dateRangeText.textContent = `${dateRangePicker.formatDate(startDate, 'M j, Y')} - ${dateRangePicker.formatDate(endDate, 'M j, Y')}`;
    }

    // View Toggle
    viewOptions.forEach(option => {
        option.addEventListener('click', function() {
            const view = this.getAttribute('data-view');
            viewOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            // In a real app, you would update the view here
            console.log(`Switched to ${view} view`);
        });
    });

    // Apply Filters
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            // Show loading state
            const originalText = this.innerHTML;
            this.disabled = true;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Applying...';
            
            // Simulate API call
            setTimeout(() => {
                // Update analytics data based on filters
                updateAnalyticsData();
                
                // Reset button state
                this.disabled = false;
                this.innerHTML = originalText;
                
                // Show success message
                showToast('Filters applied successfully', 'success');
            }, 1500);
        });
    }

    // Reset Filters
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', function() {
            // Reset date range to default (last 30 days)
            if (dateRangePicker) {
                const endDate = new Date();
                const startDate = new Date();
                startDate.setDate(startDate.getDate() - 30);
                dateRangePicker.setDate([startDate, endDate]);
            }
            
            // Reset other filter inputs
            document.querySelectorAll('select, input[type="text"], input[type="number"]').forEach(input => {
                if (input.type === 'checkbox') {
                    input.checked = false;
                } else if (input.type === 'select-one') {
                    input.selectedIndex = 0;
                } else {
                    input.value = '';
                }
            });
            
            // Show success message
            showToast('Filters reset successfully', 'info');
        });
    }

    // Export Data
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            const exportFormat = prompt('Export as (CSV/PDF/Excel):', 'PDF');
            if (exportFormat) {
                // Show loading state
                const originalText = this.innerHTML;
                this.disabled = true;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Exporting...';
                
                // Simulate export
                setTimeout(() => {
                    // Reset button state
                    this.disabled = false;
                    this.innerHTML = originalText;
                    
                    // Show success message
                    showToast(`Exported as ${exportFormat.toUpperCase()} successfully`, 'success');
                }, 2000);
            }
        });
    }

    // Update stats cards with animation
    function updateStatsCards() {
        statsCards.forEach(card => {
            const valueElement = card.querySelector('.card-value');
            const targetValue = parseInt(valueElement.getAttribute('data-target'));
            let currentValue = 0;
            const duration = 2000; // Animation duration in ms
            const increment = targetValue / (duration / 16); // 60fps
            
            const updateValue = () => {
                currentValue += increment;
                if (currentValue < targetValue) {
                    valueElement.textContent = Math.ceil(currentValue).toLocaleString();
                    requestAnimationFrame(updateValue);
                } else {
                    valueElement.textContent = targetValue.toLocaleString();
                }
            };
            
            updateValue();
        });
    }

    // Initialize charts (using Chart.js - make sure to include it in your project)
    function initCharts() {
        // Case Status Chart
        const statusCtx = document.getElementById('caseStatusChart');
        if (statusCtx) {
            new Chart(statusCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Open', 'In Progress', 'Resolved', 'Closed'],
                    datasets: [{
                        data: [12, 19, 8, 5],
                        backgroundColor: [
                            '#4361ee',
                            '#ff9f1c',
                            '#2ec4b6',
                            '#6c757d'
                        ],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: {
                        legend: {
                            position: 'right'
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.raw || 0;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = Math.round((value / total) * 100);
                                    return `${label}: ${value} (${percentage}%)`;
                                }
                            }
                        }
                    }
                }
            });
        }

        // Case Trend Chart
        const trendCtx = document.getElementById('caseTrendChart');
        if (trendCtx) {
            new Chart(trendCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    datasets: [
                        {
                            label: 'New Cases',
                            data: [12, 15, 18, 25, 22, 28, 35, 30, 32, 40, 45, 50],
                            borderColor: '#4361ee',
                            backgroundColor: 'rgba(67, 97, 238, 0.1)',
                            borderWidth: 2,
                            tension: 0.3,
                            fill: true
                        },
                        {
                            label: 'Resolved Cases',
                            data: [8, 10, 12, 15, 20, 18, 22, 25, 28, 30, 35, 40],
                            borderColor: '#2ec4b6',
                            backgroundColor: 'rgba(46, 196, 182, 0.1)',
                            borderWidth: 2,
                            tension: 0.3,
                            fill: true
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                drawBorder: false
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                        }
                    },
                    interaction: {
                        mode: 'nearest',
                        axis: 'x',
                        intersect: false
                    }
                }
            });
        }
    }

    // Update analytics data based on filters
    function updateAnalyticsData() {
        // In a real app, you would fetch data from your API here
        console.log('Updating analytics data...');
        
        // Simulate data update
        setTimeout(() => {
            // Update stats cards with new data
            const statsData = [
                { target: Math.floor(Math.random() * 1000) + 500 },
                { target: Math.floor(Math.random() * 500) + 100 },
                { target: Math.floor(Math.random() * 200) + 50 },
                { target: Math.floor(Math.random() * 100) + 20 }
            ];
            
            statsCards.forEach((card, index) => {
                const valueElement = card.querySelector('.card-value');
                valueElement.setAttribute('data-target', statsData[index].target);
            });
            
            // Update charts with new data
            // In a real app, you would update the chart data here
            
            // Re-run animations
            updateStatsCards();
            
            console.log('Analytics data updated');
        }, 500);
    }

    // Show toast notification
    function showToast(message, type = 'info') {
        // In a real app, you would use a toast library or create a custom toast component
        console.log(`[${type.toUpperCase()}] ${message}`);
        alert(`[${type.toUpperCase()}] ${message}`);
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', function() {
        // Initialize charts when the page loads
        if (typeof Chart !== 'undefined') {
            initCharts();
        } else {
            console.warn('Chart.js is not loaded. Charts will not be rendered.');
        }
        
        // Animate stats cards on first load
        updateStatsCards();
    });
});
