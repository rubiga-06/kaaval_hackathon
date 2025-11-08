document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const viewOptions = document.querySelectorAll('.view-option');
    const caseTable = document.querySelector('.case-table');
    const caseGrid = document.querySelector('.case-grid');
    const caseModal = document.querySelector('.case-modal');
    const modalClose = document.querySelector('.modal-close');
    const caseCards = document.querySelectorAll('.case-card');
    const caseRows = document.querySelectorAll('.case-table tbody tr');
    const filterForm = document.querySelector('.filter-form');
    const resetFiltersBtn = document.querySelector('.btn-reset-filters');
    const applyFiltersBtn = document.querySelector('.btn-apply-filters');
    const newCaseBtn = document.querySelector('.btn-new-case');
    const exportBtn = document.querySelector('.btn-export');

    // Initialize view based on saved preference or default to grid
    const savedView = localStorage.getItem('caseView') || 'grid';
    switchView(savedView);

    // View Toggle
    viewOptions.forEach(option => {
        option.addEventListener('click', function() {
            const view = this.getAttribute('data-view');
            switchView(view);
            localStorage.setItem('caseView', view);
        });
    });

    // Switch between grid and table view
    function switchView(view) {
        viewOptions.forEach(opt => {
            opt.classList.toggle('active', opt.getAttribute('data-view') === view);
        });

        if (view === 'grid') {
            caseTable.style.display = 'none';
            caseGrid.style.display = 'grid';
        } else {
            caseTable.style.display = 'table';
            caseGrid.style.display = 'none';
        }
    }

    // Open case detail modal
    function openCaseModal(caseId) {
        // In a real app, you would fetch case details by ID
        const caseData = getCaseDataById(caseId);
        if (caseData) {
            updateModalContent(caseData);
            caseModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }

    // Close modal
    function closeModal() {
        caseModal.classList.remove('show');
        document.body.style.overflow = '';
    }

    // Close modal when clicking outside content
    caseModal.addEventListener('click', function(e) {
        if (e.target === caseModal) {
            closeModal();
        }
    });

    // Close modal with button
    modalClose.addEventListener('click', closeModal);

    // Sample case data (in a real app, this would come from an API)
    function getCaseDataById(caseId) {
        const cases = [
            {
                id: 'CASE-2023-0456',
                title: 'Missing Person: John Doe',
                status: 'In Progress',
                priority: 'High',
                assignee: {
                    name: 'Dr. Sarah Johnson',
                    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
                },
                created: '2023-10-15',
                updated: '2023-10-18',
                location: 'New York, NY',
                description: 'John was last seen at Central Park wearing a blue jacket and jeans. May be traveling with a small dog.',
                timeline: [
                    {
                        date: '2023-10-15 14:30',
                        event: 'Case created',
                        details: 'Initial report filed by Jane Smith (sister)'
                    },
                    {
                        date: '2023-10-16 09:15',
                        event: 'Assigned to investigator',
                        details: 'Case assigned to Dr. Sarah Johnson'
                    },
                    {
                        date: '2023-10-17 16:45',
                        event: 'Status update',
                        details: 'Potential sighting reported near 5th Avenue. Video footage under review.'
                    }
                ]
            },
            // Add more sample cases as needed
        ];
        
        return cases.find(c => c.id === caseId);
    }

    // Update modal with case data
    function updateModalContent(caseData) {
        // Update header
        document.querySelector('.modal-header h3').textContent = caseData.id + ' - ' + caseData.title;
        
        // Update case details
        document.querySelector('.case-detail-title').textContent = caseData.title;
        document.querySelector('.case-detail-description').textContent = caseData.description;
        
        // Update metadata
        document.querySelector('.case-meta-item.status span:last-child').textContent = caseData.status;
        document.querySelector('.case-meta-item.priority span:last-child').textContent = caseData.priority;
        document.querySelector('.case-meta-item.location span:last-child').textContent = caseData.location;
        document.querySelector('.case-meta-item.created span:last-child').textContent = new Date(caseData.created).toLocaleDateString();
        document.querySelector('.case-meta-item.updated span:last-child').textContent = new Date(caseData.updated).toLocaleDateString();
        
        // Update assignee
        const assigneeAvatar = document.querySelector('.assignee-info img');
        const assigneeName = document.querySelector('.assignee-info .assignee-name');
        assigneeAvatar.src = caseData.assignee.avatar;
        assigneeAvatar.alt = caseData.assignee.name;
        assigneeName.textContent = caseData.assignee.name;
        
        // Update timeline
        const timeline = document.querySelector('.case-timeline');
        timeline.innerHTML = '';
        
        caseData.timeline.forEach(event => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-date">${formatDateTime(event.date)}</div>
                <div class="timeline-content">
                    <strong>${event.event}</strong>
                    <p>${event.details}</p>
                </div>
            `;
            timeline.appendChild(timelineItem);
        });
    }

    // Format date for display
    function formatDateTime(dateTimeString) {
        const options = { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateTimeString).toLocaleDateString('en-US', options);
    }

    // Add click handlers to case cards
    caseCards.forEach(card => {
        card.addEventListener('click', function() {
            const caseId = this.getAttribute('data-case-id');
            openCaseModal(caseId);
        });
    });

    // Add click handlers to table rows
    caseRows.forEach(row => {
        row.addEventListener('click', function() {
            const caseId = this.getAttribute('data-case-id');
            openCaseModal(caseId);
        });
        
        // Make sure links in the row are still clickable
        row.querySelectorAll('a, button').forEach(el => {
            el.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        });
    });

    // Filter form submission
    if (filterForm) {
        filterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            applyFilters();
        });
    }

    // Reset filters
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', function() {
            if (filterForm) {
                filterForm.reset();
                applyFilters();
            }
        });
    }

    // Apply filters
    function applyFilters() {
        // In a real app, this would filter the cases based on form values
        console.log('Applying filters...');
        // Show loading state
        const originalText = applyFiltersBtn.innerHTML;
        applyFiltersBtn.disabled = true;
        applyFiltersBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Applying...';
        
        // Simulate API call
        setTimeout(() => {
            // In a real app, you would update the case list with filtered results
            console.log('Filters applied');
            applyFiltersBtn.innerHTML = originalText;
            applyFiltersBtn.disabled = false;
        }, 1000);
    }

    // New case button
    if (newCaseBtn) {
        newCaseBtn.addEventListener('click', function() {
            // In a real app, this would open a new case form
            console.log('Open new case form');
            // For demo, show a message
            alert('New case form would open here');
        });
    }

    // Export button
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            // In a real app, this would export the case list
            console.log('Exporting cases...');
            // Show export options
            const exportFormat = prompt('Export as (CSV/PDF/Excel):', 'PDF');
            if (exportFormat) {
                alert(`Exporting cases as ${exportFormat.toUpperCase()}...`);
            }
        });
    }

    // Initialize data tables if needed
    if (typeof $.fn.DataTable === 'function' && $('.case-table').length) {
        $('.case-table').DataTable({
            responsive: true,
            order: [[1, 'desc']],
            pageLength: 10,
            language: {
                search: "_INPUT_",
                searchPlaceholder: "Search cases...",
                lengthMenu: "Show _MENU_ cases per page",
                zeroRecords: "No matching cases found",
                info: "Showing _START_ to _END_ of _TOTAL_ cases",
                infoEmpty: "No cases available",
                infoFiltered: "(filtered from _MAX_ total cases)"
            }
        });
    }

    // Initialize tooltips
    if (typeof $().tooltip === 'function') {
        $('[data-toggle="tooltip"]').tooltip();
    }
});
