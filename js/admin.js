document.addEventListener('DOMContentLoaded', function() {
    // Toggle sidebar
    const toggleSidebar = document.querySelector('.toggle-sidebar');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (toggleSidebar) {
        toggleSidebar.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            mainContent.classList.toggle('expanded');
        });
    }

    // Toggle user menu
    const userMenuToggle = document.querySelector('.user-menu-toggle');
    const userMenu = document.querySelector('.user-menu');
    
    if (userMenuToggle) {
        userMenuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            userMenu.classList.toggle('active');
        });
    }

    // Close user menu when clicking outside
    document.addEventListener('click', function(e) {
        if (userMenu && !userMenu.contains(e.target) && !userMenuToggle.contains(e.target)) {
            userMenu.classList.remove('active');
        }
    });

    // Toggle between sections
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const sections = document.querySelectorAll('section[id]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Hide all sections
            sections.forEach(section => {
                section.style.display = 'none';
            });
            
            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.style.display = 'block';
            }
            
            // Update active state in navigation
            navLinks.forEach(navLink => {
                navLink.parentElement.classList.remove('active');
            });
            this.parentElement.classList.add('active');
        });
    });

    // Settings tabs functionality
    const settingsTabs = document.querySelectorAll('.settings-tab');
    
    settingsTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            settingsTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Here you would typically show the corresponding tab content
            // For this example, we're just showing the first tab content
            // In a real app, you would have proper tab content to show/hide
        });
    });

    // Date filter buttons
    const dateFilters = document.querySelectorAll('.btn-date-filter');
    
    dateFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            dateFilters.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Here you would typically filter the data based on the selected date range
            // For this example, we're just logging the selected filter
            console.log('Date filter:', this.textContent.trim());
        });
    });

    // Form submission handling
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Here you would typically handle form submission via AJAX
            // For this example, we're just showing a success message
            alert('Settings saved successfully!');
        });
    });

    // Initialize tooltips
    const tooltipTriggers = document.querySelectorAll('[title]');
    
    tooltipTriggers.forEach(trigger => {
        // You can initialize a tooltip library here if needed
        // For this example, we're just using the default browser tooltip
    });

    // Initialize any charts (using Chart.js as an example)
    if (typeof Chart !== 'undefined') {
        // Example chart initialization
        const ctx = document.getElementById('systemMetricsChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Active Users',
                        data: [65, 59, 80, 81, 56, 55],
                        borderColor: '#4361ee',
                        tension: 0.1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }

    // Handle file uploads
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const fileName = this.files[0]?.name || 'No file selected';
            const label = this.nextElementSibling || this.parentElement;
            const labelText = label.querySelector('span') || label;
            
            if (labelText) {
                labelText.textContent = fileName;
            }
            
            // Here you could add file validation if needed
            if (this.files.length > 0) {
                console.log('File selected:', this.files[0]);
            }
        });
    });

    // Handle user status toggles
    const statusToggles = document.querySelectorAll('.user-status-toggle');
    
    statusToggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const userId = this.dataset.userId;
            const isActive = this.checked;
            
            // Here you would typically make an API call to update the user status
            console.log(`User ${userId} status: ${isActive ? 'Active' : 'Inactive'}`);
            
            // Update UI immediately (optimistic update)
            const statusBadge = this.closest('tr').querySelector('.user-status');
            if (statusBadge) {
                statusBadge.textContent = isActive ? 'Active' : 'Inactive';
                statusBadge.className = `badge badge-${isActive ? 'success' : 'danger'}`;
            }
        });
    });

    // Handle user deletion
    const deleteButtons = document.querySelectorAll('.btn-delete-user');
    
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const userId = this.dataset.userId;
            
            if (confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
                // Here you would typically make an API call to delete the user
                console.log('Deleting user:', userId);
                
                // Remove the user row from the table
                this.closest('tr').remove();
                
                // Show a success message
                alert('User deleted successfully!');
            }
        });
    });

    // Handle maintenance mode toggle
    const maintenanceToggle = document.getElementById('maintenanceMode');
    if (maintenanceToggle) {
        maintenanceToggle.addEventListener('change', function() {
            const isMaintenance = this.checked;
            const maintenanceMessage = document.querySelector('textarea[placeholder*="maintenance"]');
            
            if (isMaintenance) {
                maintenanceMessage.disabled = false;
                console.log('Maintenance mode enabled');
                console.log('Maintenance message:', maintenanceMessage.value);
            } else {
                maintenanceMessage.disabled = true;
                console.log('Maintenance mode disabled');
            }
        });
    }

    // Initialize any other plugins or components as needed
    // For example, date pickers, select2, etc.
    
    // Example: Initialize a date picker
    if (typeof flatpickr !== 'undefined') {
        flatpickr('input[type="date"]', {
            dateFormat: 'Y-m-d',
            allowInput: true
        });
    }
});

// Utility functions
function showNotification(message, type = 'success') {
    // You can implement a notification system here
    // For this example, we're just using alert
    alert(`${type.toUpperCase()}: ${message}`);
}

function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Export functions if using modules
// export { showNotification, formatDate };
