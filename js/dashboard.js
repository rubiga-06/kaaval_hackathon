// Dashboard functionality

// DOM Elements
const searchInput = document.querySelector('.search-bar input');
const searchMatchSection = document.getElementById('search');
const caseManagementSection = document.getElementById('cases');

// Navigation click handlers
document.querySelectorAll('.sidebar-nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = link.getAttribute('href');
        if (target.startsWith('#')) {
            e.preventDefault();
            showSection(target);
            updateActiveNav(link);
        }
    });
});

// Show selected section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'none';
    });

    // Show selected section
    const section = document.querySelector(sectionId);
    if (section) {
        section.style.display = 'block';
    }

    // Initialize section if needed
    if (sectionId === '#search') {
        initSearchSection();
    } else if (sectionId === '#cases') {
        initCaseManagement();
    }
}

// Update active navigation
function updateActiveNav(clickedLink) {
    document.querySelectorAll('.sidebar-nav a').forEach(link => {
        link.parentElement.classList.remove('active');
    });
    clickedLink.parentElement.classList.add('active');
}

// Initialize Search Section
function initSearchSection() {
    // Add event listeners for search
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        // Implement search logic here
        console.log('Searching for:', query);
    });

    // Add event listeners for file upload
    const fileInput = document.querySelector('.file-upload input[type="file"]');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileUpload);
    }
}

// Handle file upload for image search
function handleFileUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const preview = document.getElementById('image-preview');
            if (preview) {
                preview.src = event.target.result;
                preview.style.display = 'block';
                // Here you would typically send the image to your backend for processing
                console.log('Image uploaded:', file.name);
            }
        };
        reader.readAsDataURL(file);
    }
}

// Initialize Case Management
function initCaseManagement() {
    // Add event listeners for case actions
    document.querySelectorAll('.case-actions button').forEach(button => {
        button.addEventListener('click', (e) => {
            const action = e.target.getAttribute('data-action');
            if (action) {
                handleCaseAction(action);
            }
        });
    });

    // Initialize any case management components
    // For example, modals, forms, etc.
}

// Handle case actions (create, edit, delete, etc.)
function handleCaseAction(action) {
    switch (action) {
        case 'create':
            showCaseModal();
            break;
        case 'filter':
            showFilterModal();
            break;
        case 'export':
            exportCases();
            break;
        default:
            console.log('Action not implemented:', action);
    }
}

// Show case creation/editing modal
function showCaseModal(caseData = null) {
    // Implement modal display logic
    console.log('Show case modal', caseData || 'new case');
}

// Show filter modal
function showFilterModal() {
    // Implement filter modal display logic
    console.log('Show filter modal');
}

// Export cases
function exportCases() {
    // Implement export functionality
    console.log('Exporting cases...');
}

// Initialize the dashboard when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Show dashboard by default
    showSection('#dashboard');
    
    // Initialize any other components
    initSearchSection();
    initCaseManagement();
});

// Add any additional utility functions here
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Example data for demonstration
const sampleCases = [
    {
        id: 'MF-2023-0456',
        name: 'Michael Chen',
        age: 34,
        lastSeen: '2023-10-15',
        status: 'Active',
        priority: 'High'
    },
    // Add more sample cases as needed
];
