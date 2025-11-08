// DOM Elements
const navLinks = document.querySelectorAll('.nav-links a');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const searchForm = document.querySelector('.search-box');
const reportForm = document.querySelector('.report-form');
const fileUpload = document.querySelector('.file-upload input[type="file"]');
const fileUploadLabel = document.querySelector('.file-upload label');

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            // Close mobile menu if open
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            
            // Smooth scroll to section
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Update active link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

// Mobile menu toggle
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    });
}

// Close mobile menu when clicking on a link
const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Search form submission
if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchInput = searchForm.querySelector('input[type="text"]');
        const searchTerm = searchInput.value.trim();
        
        if (searchTerm) {
            // Here you would typically make an API call to search the database
            console.log('Searching for:', searchTerm);
            // For demo purposes, we'll just show an alert
            alert(`Searching for: ${searchTerm}\nThis would trigger a search in a real application.`);
        }
    });
}

// File upload preview
if (fileUpload) {
    fileUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            fileUploadLabel.innerHTML = `<i class="fas fa-check"></i> ${file.name}`;
            
            // If this is an image, you can show a preview
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    // You can display the image preview here if needed
                    // For example, create an img element and set its src to event.target.result
                };
                reader.readAsDataURL(file);
            }
        }
    });
}

// Report form submission
if (reportForm) {
    reportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(reportForm);
        const reportData = {};
        
        // Convert FormData to object
        for (let [key, value] of formData.entries()) {
            reportData[key] = value;
        }
        
        // Here you would typically send this data to your backend
        console.log('Report Data:', reportData);
        
        // Show success message
        alert('Thank you for your report. We will review the information and take appropriate action.');
        
        // Reset form
        reportForm.reset();
        if (fileUploadLabel) {
            fileUploadLabel.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Choose a photo';
        }
    });
}

// Sticky header on scroll
const header = document.querySelector('.header');
if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            header.style.background = 'white';
        }
    });
}

// Animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.feature-card, .case-card, .report-container');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial styles for animation
window.addEventListener('load', () => {
    const elements = document.querySelectorAll('.feature-card, .case-card, .report-container');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger animation on load
    setTimeout(animateOnScroll, 300);
});

// Add scroll event listener for animation
window.addEventListener('scroll', animateOnScroll);

// Sample data for recent cases (in a real app, this would come from an API)
const sampleCases = [
    {
        id: 1,
        name: 'Rahul Sharma',
        age: 25,
        gender: 'Male',
        lastSeen: 'Mumbai',
        dateMissing: '2023-10-15',
        status: 'missing',
        image: 'https://via.placeholder.com/300x400?text=Missing+Person'
    },
    {
        id: 2,
        name: 'Priya Patel',
        age: 19,
        gender: 'Female',
        lastSeen: 'Delhi',
        dateMissing: '2023-11-01',
        status: 'missing',
        image: 'https://via.placeholder.com/300x400?text=Missing+Person'
    },
    {
        id: 3,
        name: 'Amit Kumar',
        age: 32,
        gender: 'Male',
        lastSeen: 'Bangalore',
        dateMissing: '2023-10-28',
        status: 'found',
        image: 'https://via.placeholder.com/300x400?text=Found+Person'
    }
];

// Function to create case cards
function createCaseCards() {
    const casesContainer = document.querySelector('.cases-grid');
    if (!casesContainer) return;
    
    // Clear any existing placeholder content
    casesContainer.innerHTML = '';
    
    // Create and append case cards
    sampleCases.forEach(caseItem => {
        const caseCard = document.createElement('div');
        caseCard.className = 'case-card';
        
        caseCard.innerHTML = `
            <div class="case-image">
                <img src="${caseItem.image}" alt="${caseItem.name}">
                <span class="status ${caseItem.status}">
                    ${caseItem.status === 'missing' ? 'Missing' : 'Found'}
                </span>
            </div>
            <div class="case-details">
                <h3>${caseItem.name}</h3>
                <p><i class="fas fa-user"></i> ${caseItem.age} years, ${caseItem.gender}</p>
                <p><i class="fas fa-map-marker-alt"></i> Last seen in ${caseItem.lastSeen}</p>
                <p><i class="far fa-calendar"></i> Missing since: ${formatDate(caseItem.dateMissing)}</p>
                <button class="btn-view-details">View Details</button>
            </div>
        `;
        
        casesContainer.appendChild(caseCard);
    });
}

// Helper function to format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// File Upload Functionality
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');
const reportForm = document.getElementById('reportForm');

if (uploadArea && fileInput) {
    // Handle drag and drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    // Highlight drop area when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, unhighlight, false);
    });

    function highlight() {
        uploadArea.classList.add('highlight');
    }

    function unhighlight() {
        uploadArea.classList.remove('highlight');
    }

    // Handle dropped files
    uploadArea.addEventListener('drop', handleDrop, false);
    uploadArea.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', handleFiles);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles({ target: { files } });
    }

    function handleFiles(e) {
        const files = e.target.files;
        if (files.length > 0) {
            [...files].forEach(file => {
                if (file.type.startsWith('image/')) {
                    displayFile(file);
                }
            });
        }
    }

    function displayFile(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <i class="fas fa-image"></i>
                <span>${file.name}</span>
                <i class="fas fa-times remove-file" data-file="${file.name}"></i>
            `;
            fileList.appendChild(fileItem);
        };
        reader.readAsDataURL(file);
    }

    // Remove file
    fileList.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-file')) {
            e.target.closest('.file-item').remove();
            // Here you would also remove the file from the FormData if needed
        }
    });
}

// Form Submission
if (reportForm) {
    reportForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic form validation
        const requiredFields = ['missingName', 'age', 'lastSeen', 'lastSeenDate'];
        let isValid = true;
        
        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = 'red';
                field.addEventListener('input', function() {
                    if (this.value.trim()) {
                        this.style.borderColor = '#ddd';
                    }
                });
            }
        });
        
        if (!isValid) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Create FormData object
        const formData = new FormData();
        
        // Add form data
        formData.append('name', document.getElementById('missingName').value);
        formData.append('age', document.getElementById('age').value);
        formData.append('gender', document.getElementById('gender').value);
        formData.append('lastSeen', document.getElementById('lastSeen').value);
        formData.append('lastSeenDate', document.getElementById('lastSeenDate').value);
        formData.append('description', document.getElementById('description').value);
        
        // Add files
        const files = fileInput.files;
        for (let i = 0; i < files.length; i++) {
            formData.append('photos', files[i]);
        }
        
        // Here you would typically send the form data to your server
        console.log('Form data:', Object.fromEntries(formData));
        
        // Simulate form submission
        const submitBtn = reportForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Submitted!';
            
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <div>
                    <h3>Report Submitted Successfully!</h3>
                    <p>Thank you for your submission. We'll review the information and get back to you soon.</p>
                </div>
            `;
            
            reportForm.innerHTML = '';
            reportForm.appendChild(successMessage);
            
            // Redirect to home page after 3 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
            
        }, 1500);
    });
}

// Initialize case cards when the page loads
document.addEventListener('DOMContentLoaded', () => {
    createCaseCards();
    
    // Add click event listeners to view details buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-view-details')) {
            // In a real app, this would open a modal or navigate to a details page
            alert('This would show more details about the case in a real application.');
        }
    });
    
    // Add active class to nav links based on scroll position
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
