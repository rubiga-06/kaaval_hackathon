document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const tabIndicator = document.querySelector('.tab-indicator');
    const fileInput = document.getElementById('fileInput');
    const dropZone = document.getElementById('dropZone');
    const imagePreview = document.getElementById('imagePreview');
    const previewImage = document.getElementById('previewImage');
    const changeImageBtn = document.getElementById('changeImage');
    const searchImageBtn = document.getElementById('searchImage');
    const noResults = document.getElementById('noResults');
    const resultsGrid = document.getElementById('resultsGrid');
    const resultsList = document.getElementById('resultsList');
    const resultsCount = document.getElementById('resultsCount');
    const confidenceRange = document.getElementById('confidenceRange');
    const confidenceValue = document.querySelector('.confidence-value');
    const showAdvancedFilters = document.getElementById('showAdvancedFilters');
    const advancedFilters = document.getElementById('advancedFilters');
    const resetFiltersBtn = document.getElementById('resetFilters');
    const applyTextSearchBtn = document.getElementById('applyTextSearch');
    const resetOptionsBtn = document.getElementById('resetOptions');
    const trySampleImageBtn = document.getElementById('trySampleImage');
    const zoomInBtn = document.getElementById('zoomIn');
    const zoomOutBtn = document.getElementById('zoomOut');
    const viewOptions = document.querySelectorAll('[data-view]');
    const statusTags = document.querySelectorAll('.status-tag');
    const btnOptions = document.querySelectorAll('.btn-option');

    // Tab Switching
    function switchTab(tabId) {
        // Update active tab button
        tabBtns.forEach(btn => {
            if (btn.getAttribute('data-tab') === tabId) {
                btn.classList.add('active');
                // Move indicator
                const tabRect = btn.getBoundingClientRect();
                const containerRect = btn.parentElement.getBoundingClientRect();
                tabIndicator.style.width = `${tabRect.width}px`;
                tabIndicator.style.transform = `translateX(${tabRect.left - containerRect.left}px)`;
            } else {
                btn.classList.remove('active');
            }
        });

        // Show corresponding tab content
        tabPanes.forEach(pane => {
            if (pane.id === tabId) {
                pane.classList.add('active');
            } else {
                pane.classList.remove('active');
            }
        });
    }

    // Initialize tab indicator position
    function initTabIndicator() {
        const activeTab = document.querySelector('.tab-btn.active');
        if (activeTab) {
            const tabRect = activeTab.getBoundingClientRect();
            const containerRect = activeTab.parentElement.getBoundingClientRect();
            tabIndicator.style.width = `${tabRect.width}px`;
            tabIndicator.style.transform = `translateX(${tabRect.left - containerRect.left}px)`;
        }
    }

    // File Upload Handling
    function handleFileSelect(file) {
        if (!file.type.match('image.*')) {
            alert('Please select an image file (JPG, PNG, etc.)');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            previewImage.src = e.target.result;
            dropZone.style.display = 'none';
            imagePreview.style.display = 'block';
            
            // Simulate face detection (in a real app, this would use a face detection library)
            simulateFaceDetection();
        };
        reader.readAsDataURL(file);
    }

    // Simulate face detection (for demo purposes)
    function simulateFaceDetection() {
        setTimeout(() => {
            const faceMarker = document.querySelector('.face-marker');
            faceMarker.style.display = 'block';
            
            // Position the face marker (random position for demo)
            const previewRect = document.querySelector('.preview-container').getBoundingClientRect();
            const faceSize = Math.min(previewRect.width, previewRect.height) * 0.5;
            const x = (previewRect.width - faceSize) * 0.3;
            const y = (previewRect.height - faceSize) * 0.2;
            
            faceMarker.style.width = `${faceSize}px`;
            faceMarker.style.height = `${faceSize}px`;
            faceMarker.style.left = `${x}px`;
            faceMarker.style.top = `${y}px`;
        }, 800);
    }

    // Zoom functionality
    let currentScale = 1;
    const zoomStep = 0.1;
    const maxScale = 3;
    const minScale = 0.5;

    function updateZoom() {
        previewImage.style.transform = `scale(${currentScale})`;
        // Disable/enable zoom buttons based on current scale
        zoomInBtn.disabled = currentScale >= maxScale;
        zoomOutBtn.disabled = currentScale <= minScale;
    }

    // Event Listeners
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        if (fileInput.files.length > 0) {
            handleFileSelect(fileInput.files[0]);
        }
    });

    // Drag and drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });

    function highlight() {
        dropZone.classList.add('highlight');
    }

    function unhighlight() {
        dropZone.classList.remove('highlight');
    }

    dropZone.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const file = dt.files[0];
        if (file) {
            handleFileSelect(file);
        }
    }

    // Change image button
    changeImageBtn.addEventListener('click', () => {
        fileInput.click();
    });

    // Search button
    searchImageBtn.addEventListener('click', () => {
        if (!previewImage.src || previewImage.src === '#') {
            alert('Please upload an image first');
            return;
        }
        
        // Show loading state
        searchImageBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
        searchImageBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show results
            noResults.style.display = 'none';
            resultsGrid.innerHTML = generateSampleResults();
            resultsList.innerHTML = generateListResults();
            resultsCount.textContent = '12';
            
            // Reset button
            searchImageBtn.innerHTML = '<i class="fas fa-search"></i> Search Matches';
            searchImageBtn.disabled = false;
            
            // Show pagination
            document.querySelector('.pagination').style.display = 'flex';
        }, 1500);
    });

    // Confidence range input
    confidenceRange.addEventListener('input', (e) => {
        confidenceValue.textContent = `${e.target.value}%`;
    });

    // Toggle advanced filters
    showAdvancedFilters?.addEventListener('click', () => {
        advancedFilters.style.display = advancedFilters.style.display === 'none' ? 'block' : 'none';
        showAdvancedFilters.innerHTML = advancedFilters.style.display === 'none' ? 
            '<i class="fas fa-sliders-h"></i> Show Advanced Filters' : 
            '<i class="fas fa-times"></i> Hide Advanced Filters';
    });

    // Reset filters
    resetFiltersBtn?.addEventListener('click', () => {
        const formInputs = advancedFilters.querySelectorAll('input, select');
        formInputs.forEach(input => {
            if (input.type === 'text' || input.type === 'number' || input.tagName === 'SELECT') {
                input.value = '';
            } else if (input.type === 'date') {
                input.value = '';
            }
        });
        
        // Reset status tags
        statusTags.forEach(tag => {
            if (tag.textContent === 'All') {
                tag.classList.add('active');
            } else {
                tag.classList.remove('active');
            }
        });
    });

    // Apply text search
    applyTextSearchBtn?.addEventListener('click', () => {
        // In a real app, this would submit the search form or make an API call
        console.log('Applying text search with filters');
        // Show loading state
        const searchBtn = document.querySelector('.search-btn');
        const originalText = searchBtn.innerHTML;
        searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
        searchBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show results
            const textResultsList = document.getElementById('textResultsList');
            if (textResultsList) {
                textResultsList.innerHTML = generateTextSearchResults();
                document.querySelector('.text-search-results .no-results').style.display = 'none';
                document.querySelector('.text-search-results .pagination').style.display = 'flex';
                document.querySelector('.text-search-results .badge').textContent = '8';
            }
            
            // Reset button
            searchBtn.innerHTML = originalText;
            searchBtn.disabled = false;
        }, 1200);
    });

    // Reset search options
    resetOptionsBtn?.addEventListener('click', () => {
        // Reset confidence
        confidenceRange.value = 80;
        confidenceValue.textContent = '80%';
        
        // Reset date range
        document.getElementById('startDate').value = '';
        document.getElementById('endDate').value = '';
        
        // Reset search type
        btnOptions.forEach(btn => {
            if (btn.getAttribute('data-value') === 'face') {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Reset location
        document.querySelector('input[placeholder="Search by location..."]').value = '';
    });

    // Try sample image
    trySampleImageBtn?.addEventListener('click', () => {
        // Use a sample image URL
        const sampleImageUrl = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80';
        
        // Simulate file selection
        fetch(sampleImageUrl)
            .then(res => res.blob())
            .then(blob => {
                const file = new File([blob], 'sample.jpg', { type: 'image/jpeg' });
                handleFileSelect(file);
                
                // Auto-search after a short delay
                setTimeout(() => {
                    searchImageBtn.click();
                }, 500);
            });
    });

    // Zoom controls
    zoomInBtn?.addEventListener('click', () => {
        if (currentScale < maxScale) {
            currentScale = Math.min(currentScale + zoomStep, maxScale);
            updateZoom();
        }
    });

    zoomOutBtn?.addEventListener('click', () => {
        if (currentScale > minScale) {
            currentScale = Math.max(currentScale - zoomStep, minScale);
            updateZoom();
        }
    });

    // View options (grid/list)
    viewOptions.forEach(option => {
        option.addEventListener('click', () => {
            const view = option.getAttribute('data-view');
            viewOptions.forEach(opt => opt.classList.toggle('active', opt === option));
            
            if (view === 'grid') {
                resultsGrid.style.display = 'grid';
                resultsList.style.display = 'none';
            } else {
                resultsGrid.style.display = 'none';
                resultsList.style.display = 'flex';
            }
        });
    });

    // Status tag selection
    statusTags.forEach(tag => {
        tag.addEventListener('click', () => {
            if (tag.textContent === 'All') {
                // If 'All' is clicked, deactivate all other tags
                statusTags.forEach(t => {
                    if (t !== tag) t.classList.remove('active');
                });
            } else {
                // If another tag is clicked, deactivate 'All'
                statusTags[0].classList.remove('active');
            }
            
            // Toggle the clicked tag
            tag.classList.toggle('active');
            
            // If no tags are active, activate 'All'
            const activeTags = document.querySelectorAll('.status-tag.active');
            if (activeTags.length === 0) {
                statusTags[0].classList.add('active');
            }
        });
    });

    // Button option selection
    btnOptions.forEach(btn => {
        btn.addEventListener('click', () => {
            // For radio-like behavior (only one active at a time)
            if (btn.closest('.btn-group')) {
                btn.closest('.btn-group').querySelectorAll('.btn-option').forEach(b => {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
            } else {
                // For toggle behavior
                    btn.classList.toggle('active');
                }
            });
        });
    
        // Initialize
        initTabIndicator();
        
        // Set default date to today for end date
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('endDate')?.setAttribute('max', today);
        
        // Generate sample results for demo
        function generateSampleResults() {
            const sampleResults = [];
            const sampleData = [
                { id: 1, name: 'John Doe', age: 28, location: 'New York, NY', date: '2023-10-15', confidence: 92, image: 'https://randomuser.me/api/portraits/men/1.jpg' },
                { id: 2, name: 'Jane Smith', age: 32, location: 'Los Angeles, CA', date: '2023-10-14', confidence: 88, image: 'https://randomuser.me/api/portraits/women/1.jpg' },
                { id: 3, name: 'Robert Johnson', age: 45, location: 'Chicago, IL', date: '2023-10-13', confidence: 85, image: 'https://randomuser.me/api/portraits/men/2.jpg' },
                { id: 4, name: 'Emily Davis', age: 23, location: 'Houston, TX', date: '2023-10-12', confidence: 82, image: 'https://randomuser.me/api/portraits/women/2.jpg' },
                { id: 5, name: 'Michael Wilson', age: 35, location: 'Phoenix, AZ', date: '2023-10-11', confidence: 79, location: 'Phoenix, AZ', date: '2023-10-11', confidence: 79, image: 'https://randomuser.me/api/portraits/men/3.jpg' },
                { id: 6, name: 'Sarah Brown', age: 29, location: 'Philadelphia, PA', date: '2023-10-10', confidence: 76, image: 'https://randomuser.me/api/portraits/women/3.jpg' }
            ];
            
            sampleData.forEach(person => {
                sampleResults.push(`
                    <div class="result-card">
                        <div class="result-image">
                            <img src="${person.image}" alt="${person.name}">
                            <div class="confidence-badge" style="background: ${getConfidenceColor(person.confidence)}">
                                ${person.confidence}%
                            </div>
                        </div>
                        <div class="result-details">
                            <h4>${person.name}</h4>
                            <div class="result-meta">
                                <span><i class="fas fa-user"></i> ${person.age} years</span>
                                <span><i class="fas fa-map-marker-alt"></i> ${person.location}</span>
                                <span><i class="far fa-calendar"></i> ${formatDate(person.date)}</span>
                            </div>
                            <div class="result-actions">
                                <button class="btn btn-sm btn-outline">
                                    <i class="far fa-eye"></i> View
                                </button>
                                <button class="btn btn-sm btn-primary">
                                    <i class="fas fa-link"></i> Match
                                </button>
                            </div>
                        </div>
                    </div>
                `);
            });
            
            return sampleResults.join('');
        }
        
        function generateListResults() {
            const sampleData = [
                { id: 1, name: 'John Doe', age: 28, location: 'New York, NY', date: '2023-10-15', confidence: 92, image: 'https://randomuser.me/api/portraits/men/1.jpg' },
                { id: 2, name: 'Jane Smith', age: 32, location: 'Los Angeles, CA', date: '2023-10-14', confidence: 88, image: 'https://randomuser.me/api/portraits/women/1.jpg' },
                { id: 3, name: 'Robert Johnson', age: 45, location: 'Chicago, IL', date: '2023-10-13', confidence: 85, image: 'https://randomuser.me/api/portraits/men/2.jpg' },
                { id: 4, name: 'Emily Davis', age: 23, location: 'Houston, TX', date: '2023-10-12', confidence: 82, image: 'https://randomuser.me/api/portraits/women/2.jpg' },
                { id: 5, name: 'Michael Wilson', age: 35, location: 'Phoenix, AZ', date: '2023-10-11', confidence: 79, image: 'https://randomuser.me/api/portraits/men/3.jpg' },
                { id: 6, name: 'Sarah Brown', age: 29, location: 'Philadelphia, PA', date: '2023-10-10', confidence: 76, image: 'https://randomuser.me/api/portraits/women/3.jpg' }
            ];
            
            return sampleData.map(person => `
                <div class="result-item">
                    <div class="result-item-image">
                        <img src="${person.image}" alt="${person.name}">
                        <div class="confidence-badge" style="background: ${getConfidenceColor(person.confidence)}">
                            ${person.confidence}%
                        </div>
                    </div>
                    <div class="result-item-details">
                        <div class="result-item-header">
                            <h4>${person.name}</h4>
                            <span class="result-item-location">
                                <i class="fas fa-map-marker-alt"></i> ${person.location}
                            </span>
                        </div>
                        <div class="result-item-meta">
                            <span><i class="fas fa-user"></i> ${person.age} years</span>
                            <span><i class="far fa-calendar"></i> ${formatDate(person.date)}</span>
                        </div>
                        <div class="result-item-description">
                            Last seen near Central Park wearing a blue jacket and jeans. May be traveling with a small dog.
                        </div>
                    </div>
                    <div class="result-item-actions">
                        <button class="btn btn-sm btn-outline">
                            <i class="far fa-eye"></i> View
                        </button>
                        <button class="btn btn-sm btn-primary">
                            <i class="fas fa-link"></i> Match
                        </button>
                    </div>
                </div>
            `).join('');
        }
        
        function generateTextSearchResults() {
            const sampleData = [
                { 
                    id: 1, 
                    name: 'Alex Johnson', 
                    age: 25, 
                    location: 'Miami, FL', 
                    dateReported: '2023-10-05', 
                    lastSeen: '2023-10-01',
                    status: 'Missing',
                    image: 'https://randomuser.me/api/portraits/men/4.jpg',
                    description: 'Last seen at a local coffee shop. Was wearing a red t-shirt and blue jeans.'
                },
                { 
                    id: 2, 
                    name: 'Maria Garcia', 
                    age: 31, 
                    location: 'San Antonio, TX', 
                    dateReported: '2023-10-04', 
                    lastSeen: '2023-09-30',
                    status: 'Missing',
                    image: 'https://randomuser.me/api/portraits/women/4.jpg',
                    description: 'Last seen at her workplace. Has a tattoo of a butterfly on her right wrist.'
                },
                { 
                    id: 3, 
                    name: 'James Wilson', 
                    age: 42, 
                    location: 'San Diego, CA', 
                    dateReported: '2023-10-03', 
                    lastSeen: '2023-09-28',
                    status: 'Found',
                    image: 'https://randomuser.me/api/portraits/men/5.jpg',
                    description: 'Was found safe at a local shelter. Reunited with family on 2023-10-10.'
                }
            ];
            
            return sampleData.map(person => `
                <div class="text-result-item">
                    <div class="text-result-image">
                        <img src="${person.image}" alt="${person.name}">
                        <span class="status-badge ${person.status.toLowerCase()}">${person.status}</span>
                    </div>
                    <div class="text-result-content">
                        <div class="text-result-header">
                            <h4>${person.name} <span class="age">${person.age} years</span></h4>
                            <div class="text-result-meta">
                                <span><i class="fas fa-map-marker-alt"></i> ${person.location}</span>
                                <span><i class="far fa-calendar"></i> Last seen: ${formatDate(person.lastSeen)}</span>
                                <span><i class="far fa-calendar-check"></i> Reported: ${formatDate(person.dateReported)}</span>
                            </div>
                        </div>
                        <div class="text-result-description">
                            ${person.description}
                        </div>
                    </div>
                    <div class="text-result-actions">
                        <button class="btn btn-sm btn-outline">
                            <i class="far fa-eye"></i> View Details
                        </button>
                        <button class="btn btn-sm btn-primary">
                            <i class="fas fa-phone"></i> Contact
                        </button>
                    </div>
                </div>
            `).join('');
        }
        
        // Helper functions
        function getConfidenceColor(confidence) {
            if (confidence >= 90) return '#4caf50'; // Green
            if (confidence >= 80) return '#8bc34a'; // Light green
            if (confidence >= 70) return '#ffc107'; // Yellow
            if (confidence >= 60) return '#ff9800'; // Orange
            return '#f44336'; // Red
        }
        
        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'short', day: 'numeric' };
            return new Date(dateString).toLocaleDateString('en-US', options);
        }
    });
