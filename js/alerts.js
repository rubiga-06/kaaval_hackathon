document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const alertCards = document.querySelectorAll('.alert-card');
    const alertModal = document.getElementById('alertModal');
    const modalClose = document.querySelector('.modal-close');
    const markAsReadBtns = document.querySelectorAll('.mark-as-read');
    const markAllReadBtn = document.getElementById('markAllRead');
    const alertFilters = document.querySelectorAll('.alert-filter');
    const alertSearch = document.getElementById('alertSearch');
    const alertPriorityFilter = document.getElementById('alertPriorityFilter');
    const alertStatusFilter = document.getElementById('alertStatusFilter');
    const newAlertBtn = document.getElementById('newAlertBtn');
    const alertForm = document.getElementById('alertForm');
    
    // Sample alert data (in a real app, this would come from an API)
    const alerts = [
        {
            id: 'ALERT-001',
            title: 'Potential Match Found',
            description: 'A potential match has been found for case #CASE-2023-0456. Match confidence: 87%.',
            type: 'match',
            priority: 'high',
            status: 'unread',
            date: '2023-11-08T14:30:00',
            caseId: 'CASE-2023-0456',
            caseTitle: 'Missing Person: John Doe',
            assignedTo: 'Dr. Sarah Johnson',
            tags: ['high-priority', 'potential-match']
        },
        {
            id: 'ALERT-002',
            title: 'New Case Assignment',
            description: 'You have been assigned to a new case: #CASE-2023-0457',
            type: 'assignment',
            priority: 'medium',
            status: 'read',
            date: '2023-11-07T09:15:00',
            caseId: 'CASE-2023-0457',
            caseTitle: 'Missing Person: Jane Smith',
            assignedTo: 'Dr. Sarah Johnson',
            tags: ['new-case', 'assignment']
        },
        {
            id: 'ALERT-003',
            title: 'System Maintenance',
            description: 'Scheduled maintenance is planned for November 10, 2023, from 2:00 AM to 4:00 AM.',
            type: 'system',
            priority: 'low',
            status: 'read',
            date: '2023-11-06T16:45:00',
            tags: ['maintenance', 'system']
        }
    ];

    // Initialize alerts
    function initAlerts() {
        const alertsContainer = document.querySelector('.alert-cards');
        if (!alertsContainer) return;
        
        // Clear existing alerts
        alertsContainer.innerHTML = '';
        
        // Filter and sort alerts
        const filteredAlerts = filterAlerts(alerts);
        const sortedAlerts = sortAlerts(filteredAlerts, 'date-desc');
        
        // Render alerts
        sortedAljects.forEach(alert => {
            const alertElement = createAlertCard(alert);
            alertsContainer.appendChild(alertElement);
        });
        
        // Update unread count
        updateUnreadCount();
    }
    
    // Create alert card element
    function createAlertCard(alert) {
        const alertElement = document.createElement('div');
        alertElement.className = `alert-card ${alert.priority} ${alert.status}`;
        alertElement.setAttribute('data-alert-id', alert.id);
        
        const priorityLabel = {
            'high': 'High Priority',
            'medium': 'Medium Priority',
            'low': 'Low Priority'
        }[alert.priority] || 'Normal';
        
        const icon = {
            'match': 'fas fa-fingerprint',
            'assignment': 'fas fa-user-plus',
            'system': 'fas fa-cog',
            'update': 'fas fa-bell',
            'warning': 'fas fa-exclamation-triangle'
        }[alert.type] || 'fas fa-bell';
        
        const tagsHtml = alert.tags ? alert.tags.map(tag => 
            `<span class="alert-tag">${tag}</span>`
        ).join('') : '';
        
        alertElement.innerHTML = `
            <div class="alert-card-header">
                <h3 class="alert-title">
                    <i class="${icon}"></i>
                    ${alert.title}
                </h3>
                <span class="alert-priority priority-${alert.priority}">
                    ${priorityLabel}
                </span>
            </div>
            <div class="alert-card-body">
                <div class="alert-meta">
                    <span class="meta-item">
                        <i class="far fa-clock"></i>
                        ${formatDate(alert.date)}
                    </span>
                    ${alert.caseId ? `
                    <span class="meta-item">
                        <i class="fas fa-folder-open"></i>
                        ${alert.caseId}
                    </span>` : ''}
                </div>
                <p class="alert-description">${alert.description}</p>
                ${tagsHtml ? `<div class="alert-tags">${tagsHtml}</div>` : ''}
            </div>
            <div class="alert-card-footer">
                <div class="alert-actions">
                    <button class="btn btn-sm btn-outline mark-as-read" data-alert-id="${alert.id}">
                        <i class="far fa-check-circle"></i> Mark as Read
                    </button>
                    <button class="btn btn-sm btn-primary view-details" data-alert-id="${alert.id}">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                </div>
            </div>
        `;
        
        // Add click handler for view details
        alertElement.querySelector('.view-details').addEventListener('click', (e) => {
            e.stopPropagation();
            showAlertDetails(alert.id);
        });
        
        // Add click handler for mark as read
        alertElement.querySelector('.mark-as-read').addEventListener('click', (e) => {
            e.stopPropagation();
            markAsRead(alert.id);
        });
        
        // Make entire card clickable
        alertElement.addEventListener('click', () => {
            showAlertDetails(alert.id);
        });
        
        return alertElement;
    }
    
    // Show alert details in modal
    function showAlertDetails(alertId) {
        const alert = alerts.find(a => a.id === alertId);
        if (!alert) return;
        
        // Mark as read when viewing details
        markAsRead(alertId, false);
        
        // Update modal content
        const modal = document.getElementById('alertDetailModal');
        if (!modal) return;
        
        // Set modal title and content based on alert type
        modal.querySelector('.modal-title').textContent = alert.title;
        modal.querySelector('.alert-description').textContent = alert.description;
        modal.querySelector('.alert-date').textContent = formatDate(alert.date, 'long');
        modal.querySelector('.alert-priority').textContent = 
            alert.priority.charAt(0).toUpperCase() + alert.priority.slice(1) + ' Priority';
        modal.querySelector('.alert-priority').className = `badge bg-${getPriorityClass(alert.priority)}`;
        
        // Update case info if available
        const caseInfo = modal.querySelector('.case-info');
        if (alert.caseId && caseInfo) {
            caseInfo.innerHTML = `
                <strong>Case:</strong> 
                <a href="#" class="text-primary">${alert.caseId}</a> - 
                ${alert.caseTitle || 'No title available'}
            `;
            caseInfo.style.display = 'block';
        } else if (caseInfo) {
            caseInfo.style.display = 'none';
        }
        
        // Update assigned to if available
        const assignedTo = modal.querySelector('.assigned-to');
        if (alert.assignedTo && assignedTo) {
            assignedTo.innerHTML = `
                <strong>Assigned To:</strong> ${alert.assignedTo}
            `;
            assignedTo.style.display = 'block';
        } else if (assignedTo) {
            assignedTo.style.display = 'none';
        }
        
        // Update tags
        const tagsContainer = modal.querySelector('.alert-tags');
        if (tagsContainer) {
            tagsContainer.innerHTML = alert.tags ? 
                alert.tags.map(tag => `<span class="badge bg-light text-dark me-1">${tag}</span>`).join('') :
                '<span class="text-muted">No tags</span>';
        }
        
        // Show the modal
        const modalInstance = new bootstrap.Modal(modal);
        modalInstance.show();
    }
    
    // Mark alert as read
    function markAsRead(alertId, updateUI = true) {
        const alert = alerts.find(a => a.id === alertId);
        if (alert && alert.status === 'unread') {
            alert.status = 'read';
            
            if (updateUI) {
                const alertElement = document.querySelector(`.alert-card[data-alert-id="${alertId}"]`);
                if (alertElement) {
                    alertElement.classList.remove('unread');
                    alertElement.classList.add('read');
                    
                    // Update unread count
                    updateUnreadCount();
                    
                    // Show toast notification
                    showToast('Alert marked as read', 'success');
                }
            }
        }
    }
    
    // Mark all alerts as read
    function markAllAsRead() {
        alerts.forEach(alert => {
            if (alert.status === 'unread') {
                alert.status = 'read';
            }
        });
        
        // Update UI
        document.querySelectorAll('.alert-card').forEach(card => {
            card.classList.remove('unread');
            card.classList.add('read');
        });
        
        // Update unread count
        updateUnreadCount();
        
        // Show toast notification
        showToast('All alerts marked as read', 'success');
    }
    
    // Update unread count in the UI
    function updateUnreadCount() {
        const unreadCount = alerts.filter(a => a.status === 'unread').length;
        const unreadBadge = document.getElementById('unreadCount');
        
        if (unreadBadge) {
            unreadBadge.textContent = unreadCount;
            unreadBadge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
        }
    }
    
    // Filter alerts based on search and filters
    function filterAlerts(alertsList) {
        const searchTerm = alertSearch ? alertSearch.value.toLowerCase() : '';
        const priorityFilter = alertPriorityFilter ? alertPriorityFilter.value : 'all';
        const statusFilter = alertStatusFilter ? alertStatusFilter.value : 'all';
        
        return alertsList.filter(alert => {
            // Search term filter
            const matchesSearch = !searchTerm || 
                alert.title.toLowerCase().includes(searchTerm) ||
                alert.description.toLowerCase().includes(searchTerm) ||
                (alert.caseId && alert.caseId.toLowerCase().includes(searchTerm));
            
            // Priority filter
            const matchesPriority = priorityFilter === 'all' || alert.priority === priorityFilter;
            
            // Status filter
            const matchesStatus = statusFilter === 'all' || alert.status === statusFilter;
            
            return matchesSearch && matchesPriority && matchesStatus;
        });
    }
    
    // Sort alerts
    function sortAlerts(alertsList, sortBy) {
        const sorted = [...alertsList];
        
        switch (sortBy) {
            case 'date-asc':
                return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
            case 'priority-desc':
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                return sorted.sort((a, b) => (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0));
            case 'date-desc':
            default:
                return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
        }
    }
    
    // Format date
    function formatDate(dateString, format = 'relative') {
        const date = new Date(dateString);
        const now = new Date();
        
        if (format === 'long') {
            return date.toLocaleString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }
        
        // Relative time (e.g., "2 hours ago")
        const diffInSeconds = Math.floor((now - date) / 1000);
        
        if (diffInSeconds < 60) {
            return 'Just now';
        } else if (diffInSeconds < 3600) {
            const minutes = Math.floor(diffInSeconds / 60);
            return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
        } else if (diffInSeconds < 86400) {
            const hours = Math.floor(diffInSeconds / 3600);
            return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
        } else if (diffInSeconds < 604800) {
            const days = Math.floor(diffInSeconds / 86400);
            return `${days} ${days === 1 ? 'day' : 'days'} ago`;
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    }
    
    // Get priority class for styling
    function getPriorityClass(priority) {
        return {
            'high': 'danger',
            'medium': 'warning',
            'low': 'info'
        }[priority] || 'secondary';
    }
    
    // Show toast notification
    function showToast(message, type = 'info') {
        // In a real app, you would use a toast library or create a custom toast component
        console.log(`[${type.toUpperCase()}] ${message}`);
        
        // Example with Bootstrap Toast (if available)
        const toastContainer = document.getElementById('toastContainer');
        if (toastContainer && typeof bootstrap !== 'undefined') {
            const toastEl = document.createElement('div');
            toastEl.className = `toast align-items-center text-white bg-${type} border-0`;
            toastEl.setAttribute('role', 'alert');
            toastEl.setAttribute('aria-live', 'assertive');
            toastEl.setAttribute('aria-atomic', 'true');
            
            toastEl.innerHTML = `
                <div class="d-flex">
                    <div class="toast-body">
                        ${message}
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            `;
            
            toastContainer.appendChild(toastEl);
            const toast = new bootstrap.Toast(toastEl, { autohide: true, delay: 5000 });
            toast.show();
            
            // Remove toast after it's hidden
            toastEl.addEventListener('hidden.bs.toast', function() {
                toastEl.remove();
            });
        } else {
            alert(`[${type.toUpperCase()}] ${message}`);
        }
    }
    
    // Event Listeners
    
    // Mark all as read
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', markAllAsRead);
    }
    
    // Filter change events
    if (alertSearch) {
        alertSearch.addEventListener('input', () => initAlerts());
    }
    
    if (alertPriorityFilter) {
        alertPriorityFilter.addEventListener('change', () => initAlerts());
    }
    
    if (alertStatusFilter) {
        alertStatusFilter.addEventListener('change', () => initAlerts());
    }
    
    // New alert form submission
    if (alertForm) {
        alertForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(alertForm);
            const newAlert = {
                id: `ALERT-${Math.floor(1000 + Math.random() * 9000)}`,
                title: formData.get('title') || 'New Alert',
                description: formData.get('description') || 'No description provided',
                type: formData.get('type') || 'update',
                priority: formData.get('priority') || 'medium',
                status: 'unread',
                date: new Date().toISOString(),
                tags: formData.get('tags') ? formData.get('tags').split(',').map(tag => tag.trim()) : []
            };
            
            // Add the new alert
            alerts.unshift(newAlert);
            
            // Reset form
            alertForm.reset();
            
            // Close the modal if using Bootstrap
            const modal = bootstrap.Modal.getInstance(alertForm.closest('.modal'));
            if (modal) {
                modal.hide();
            }
            
            // Refresh alerts
            initAlerts();
            
            // Show success message
            showToast('New alert created successfully', 'success');
        });
    }
    
    // Initialize the alerts when the page loads
    initAlerts();
    
    // Set up periodic refresh (every 5 minutes)
    setInterval(initAlerts, 5 * 60 * 1000);
});
