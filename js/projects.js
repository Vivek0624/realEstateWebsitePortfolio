// Projects Page JavaScript

// Project data
const projectsData = {
    project1: {
        title: "Premium Heights",
        location: "Bandra West, Mumbai",
        description: "Luxury 2 & 3 BHK apartments with modern amenities and stunning city views",
        images: [
            "img/ck/Home/105.jpg",
            "img/ck/Home/106.jpg",
            "img/ck/Home/107.jpg",
            "img/ck/Home/108.jpg"
        ],
        overview: {
            type: "Residential",
            status: "Ongoing",
            possession: "Dec 2024",
            totalUnits: "120 Units",
            floors: "15 Floors",
            developer: "Premium Real Estate",
            rera: "P51800000001"
        },
        pricing: [
            { type: "2 BHK", area: "850 sq ft", price: "₹1.2 Cr", pricePerSqFt: "₹14,118" },
            { type: "2.5 BHK", area: "950 sq ft", price: "₹1.5 Cr", pricePerSqFt: "₹15,789" },
            { type: "3 BHK", area: "1200 sq ft", price: "₹2.5 Cr", pricePerSqFt: "₹20,833" }
        ],
        amenities: [
            { icon: "fas fa-swimming-pool", name: "Swimming Pool" },
            { icon: "fas fa-dumbbell", name: "Gymnasium" },
            { icon: "fas fa-car", name: "Covered Parking" },
            { icon: "fas fa-shield-alt", name: "24/7 Security" },
            { icon: "fas fa-elevator", name: "High Speed Lifts" },
            { icon: "fas fa-tree", name: "Landscaped Gardens" },
            { icon: "fas fa-child", name: "Children's Play Area" },
            { icon: "fas fa-home", name: "Clubhouse" }
        ],
        floorPlans: [
            { type: "2 BHK", image: "img/floorplans/2bhk.jpg", area: "850 sq ft" },
            { type: "2.5 BHK", image: "img/floorplans/2.5bhk.jpg", area: "950 sq ft" },
            { type: "3 BHK", image: "img/floorplans/3bhk.jpg", area: "1200 sq ft" }
        ],
        coordinates: { lat: 19.0596, lng: 72.8295 },
        tour360: "https://example.com/360tour/project1"
    },
    project2: {
        title: "Business Plaza",
        location: "Andheri East, Mumbai",
        description: "Premium commercial spaces perfect for offices and retail outlets",
        images: [
            "img/ck/Home/106.jpg",
            "img/ck/Home/107.jpg",
            "img/ck/Home/108.jpg",
            "img/ck/Home/109.jpg"
        ],
        overview: {
            type: "Commercial",
            status: "Completed",
            possession: "Ready to Move",
            totalUnits: "80 Units",
            floors: "12 Floors",
            developer: "Premium Real Estate",
            rera: "P51800000002"
        },
        pricing: [
            { type: "Office Space", area: "400 sq ft", price: "₹80 L", pricePerSqFt: "₹20,000" },
            { type: "Retail Shop", area: "600 sq ft", price: "₹1.5 Cr", pricePerSqFt: "₹25,000" },
            { type: "Large Office", area: "2000 sq ft", price: "₹3 Cr", pricePerSqFt: "₹15,000" }
        ],
        amenities: [
            { icon: "fas fa-elevator", name: "High Speed Lifts" },
            { icon: "fas fa-wifi", name: "High Speed Internet" },
            { icon: "fas fa-car", name: "Ample Parking" },
            { icon: "fas fa-coffee", name: "Food Court" },
            { icon: "fas fa-shield-alt", name: "24/7 Security" },
            { icon: "fas fa-snowflake", name: "Central AC" },
            { icon: "fas fa-bolt", name: "Power Backup" },
            { icon: "fas fa-water", name: "Water Supply" }
        ],
        coordinates: { lat: 19.1136, lng: 72.8697 },
        tour360: "https://example.com/360tour/project2"
    },
    project3: {
        title: "Garden Residency",
        location: "Thane West, Mumbai",
        description: "Spacious 1, 2 & 3 BHK homes surrounded by lush greenery",
        images: [
            "img/ck/Home/107.jpg",
            "img/ck/Home/108.jpg",
            "img/ck/Home/109.jpg",
            "img/ck/Home/110.jpg"
        ],
        overview: {
            type: "Residential",
            status: "Ongoing",
            possession: "Mar 2025",
            totalUnits: "200 Units",
            floors: "18 Floors",
            developer: "Premium Real Estate",
            rera: "P51800000003"
        },
        pricing: [
            { type: "1 BHK", area: "600 sq ft", price: "₹65 L", pricePerSqFt: "₹10,833" },
            { type: "2 BHK", area: "850 sq ft", price: "₹1.2 Cr", pricePerSqFt: "₹14,118" },
            { type: "3 BHK", area: "1100 sq ft", price: "₹1.8 Cr", pricePerSqFt: "₹16,364" }
        ],
        amenities: [
            { icon: "fas fa-tree", name: "Landscaped Gardens" },
            { icon: "fas fa-child", name: "Kids Play Area" },
            { icon: "fas fa-running", name: "Jogging Track" },
            { icon: "fas fa-home", name: "Clubhouse" },
            { icon: "fas fa-swimming-pool", name: "Swimming Pool" },
            { icon: "fas fa-dumbbell", name: "Gymnasium" },
            { icon: "fas fa-car", name: "Covered Parking" },
            { icon: "fas fa-shield-alt", name: "24/7 Security" }
        ],
        coordinates: { lat: 19.2183, lng: 72.9781 },
        tour360: "https://example.com/360tour/project3"
    }
};

// Initialize Google Maps
function initMap() {
    const map = new google.maps.Map(document.getElementById("projectMap"), {
        zoom: 11,
        center: { lat: 19.0760, lng: 72.8777 }, // Mumbai center
        styles: [
            {
                featureType: "all",
                elementType: "geometry.fill",
                stylers: [{ weight: "2.00" }]
            },
            {
                featureType: "all",
                elementType: "geometry.stroke",
                stylers: [{ color: "#9c9c9c" }]
            }
        ]
    });

    // Add markers for each project
    Object.keys(projectsData).forEach(projectId => {
        const project = projectsData[projectId];
        const marker = new google.maps.Marker({
            position: project.coordinates,
            map: map,
            title: project.title,
            icon: {
                url: getMarkerIcon(project.overview.status),
                scaledSize: new google.maps.Size(30, 30)
            }
        });

        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div class="map-info-window">
                    <h4>${project.title}</h4>
                    <p><i class="fas fa-map-marker-alt"></i> ${project.location}</p>
                    <p><strong>Status:</strong> ${project.overview.status}</p>
                    <button class="btn btn--pink btn-sm" onclick="openProjectDetails('${projectId}')">View Details</button>
                </div>
            `
        });

        marker.addListener("click", () => {
            infoWindow.open(map, marker);
        });
    });
}

function getMarkerIcon(status) {
    const baseUrl = 'https://maps.google.com/mapfiles/ms/icons/';
    switch(status.toLowerCase()) {
        case 'ongoing': return baseUrl + 'red-dot.png';
        case 'completed': return baseUrl + 'green-dot.png';
        case 'upcoming': return baseUrl + 'orange-dot.png';
        default: return baseUrl + 'blue-dot.png';
    }
}

// Project filtering
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;
            
            // Filter projects
            projectCards.forEach(card => {
                const categories = card.dataset.category.split(' ');
                
                if (filter === 'all' || categories.includes(filter)) {
                    card.classList.remove('hidden');
                    card.classList.add('fade-in');
                } else {
                    card.classList.add('hidden');
                }
            });

            // Track filter usage
            trackEvent('Projects', 'Filter Applied', filter);
        });
    });
}

// Open project details modal
function openProjectDetails(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    // Update modal title
    document.getElementById('projectModalTitle').textContent = project.title;

    // Load project images
    loadProjectImages(project.images);

    // Load project overview
    loadProjectOverview(project);

    // Load pricing table
    loadProjectPricing(project.pricing);

    // Load amenities
    loadProjectAmenities(project.amenities);

    // Load floor plans
    loadProjectFloorplans(project.floorPlans);

    // Load location map
    loadProjectLocation(project);

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('projectModal'));
    modal.show();

    // Track modal open
    trackEvent('Projects', 'Details Viewed', project.title);
}

function loadProjectImages(images) {
    const container = document.getElementById('projectImages');
    container.innerHTML = '';

    images.forEach((image, index) => {
        const slide = document.createElement('div');
        slide.className = `carousel-item ${index === 0 ? 'active' : ''}`;
        slide.innerHTML = `<img src="${image}" class="d-block w-100" alt="Project Image ${index + 1}">`;
        container.appendChild(slide);
    });
}

function loadProjectOverview(project) {
    const container = document.getElementById('projectOverview');
    container.innerHTML = `
        <div class="project-overview">
            <h4>${project.title}</h4>
            <p class="project-location"><i class="fas fa-map-marker-alt"></i> ${project.location}</p>
            <p class="project-description">${project.description}</p>
            
            <div class="overview-details">
                <div class="row">
                    <div class="col-md-6">
                        <div class="detail-group">
                            <h5>Project Details</h5>
                            <ul class="detail-list">
                                <li><strong>Type:</strong> ${project.overview.type}</li>
                                <li><strong>Status:</strong> ${project.overview.status}</li>
                                <li><strong>Possession:</strong> ${project.overview.possession}</li>
                                <li><strong>Total Units:</strong> ${project.overview.totalUnits}</li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="detail-group">
                            <h5>Developer Info</h5>
                            <ul class="detail-list">
                                <li><strong>Developer:</strong> ${project.overview.developer}</li>
                                <li><strong>Floors:</strong> ${project.overview.floors}</li>
                                <li><strong>RERA ID:</strong> ${project.overview.rera}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function loadProjectPricing(pricing) {
    const container = document.getElementById('projectPricing');
    let tableHTML = `
        <div class="pricing-section">
            <h4>Pricing Details</h4>
            <table class="pricing-table">
                <thead>
                    <tr>
                        <th>Unit Type</th>
                        <th>Area</th>
                        <th>Price</th>
                        <th>Price per sq ft</th>
                    </tr>
                </thead>
                <tbody>
    `;

    pricing.forEach(item => {
        tableHTML += `
            <tr>
                <td>${item.type}</td>
                <td>${item.area}</td>
                <td class="price">${item.price}</td>
                <td>${item.pricePerSqFt}</td>
            </tr>
        `;
    });

    tableHTML += `
                </tbody>
            </table>
            <div class="pricing-note">
                <p><small>* Prices are subject to change. Please contact for latest pricing.</small></p>
            </div>
        </div>
    `;

    container.innerHTML = tableHTML;
}

function loadProjectAmenities(amenities) {
    const container = document.getElementById('projectAmenities');
    let amenitiesHTML = `
        <div class="amenities-section">
            <h4>Amenities & Features</h4>
            <div class="amenities-grid">
    `;

    amenities.forEach(amenity => {
        amenitiesHTML += `
            <div class="amenity-item">
                <i class="${amenity.icon}"></i>
                <span>${amenity.name}</span>
            </div>
        `;
    });

    amenitiesHTML += `
            </div>
        </div>
    `;

    container.innerHTML = amenitiesHTML;
}

function loadProjectFloorplans(floorPlans) {
    const container = document.getElementById('projectFloorplan');
    let floorplanHTML = `
        <div class="floorplan-section">
            <h4>Floor Plans</h4>
            <div class="floorplan-gallery">
    `;

    if (floorPlans && floorPlans.length > 0) {
        floorPlans.forEach(plan => {
            floorplanHTML += `
                <div class="floorplan-item">
                    <img src="${plan.image}" alt="${plan.type} Floor Plan" loading="lazy">
                    <h4>${plan.type}</h4>
                    <p>${plan.area}</p>
                </div>
            `;
        });
    } else {
        floorplanHTML += `
            <div class="floorplan-placeholder">
                <p>Floor plans will be available soon. Please contact us for more details.</p>
            </div>
        `;
    }

    floorplanHTML += `
            </div>
        </div>
    `;

    container.innerHTML = floorplanHTML;
}

function loadProjectLocation(project) {
    const container = document.getElementById('projectLocation');
    container.innerHTML = `
        <div class="location-section">
            <h4>Location & Connectivity</h4>
            <div class="location-map" id="projectLocationMap"></div>
            <div class="location-highlights">
                <h5>Nearby Landmarks</h5>
                <ul>
                    <li><i class="fas fa-train"></i> Railway Station - 2 km</li>
                    <li><i class="fas fa-plane"></i> Airport - 15 km</li>
                    <li><i class="fas fa-hospital"></i> Hospital - 1 km</li>
                    <li><i class="fas fa-graduation-cap"></i> Schools - 500m</li>
                    <li><i class="fas fa-shopping-cart"></i> Shopping Mall - 1.5 km</li>
                </ul>
            </div>
        </div>
    `;

    // Initialize location map
    setTimeout(() => {
        const locationMap = new google.maps.Map(document.getElementById("projectLocationMap"), {
            zoom: 15,
            center: project.coordinates
        });

        new google.maps.Marker({
            position: project.coordinates,
            map: locationMap,
            title: project.title
        });
    }, 500);
}

// 360° Tour functionality
function open360Tour(projectId) {
    const project = projectsData[projectId];
    if (!project || !project.tour360) {
        showNotification('360° tour not available for this project', 'info');
        return;
    }

    const container = document.getElementById('tour360Container');
    container.innerHTML = `
        <iframe 
            src="${project.tour360}" 
            width="100%" 
            height="100%" 
            frameborder="0" 
            allowfullscreen>
        </iframe>
    `;

    const modal = new bootstrap.Modal(document.getElementById('tour360Modal'));
    modal.show();

    trackEvent('Projects', '360 Tour Viewed', project.title);
}

// Download brochure for specific project
function downloadBrochure(projectId) {
    const project = projectsData[projectId];
    const projectName = project ? project.title : 'Premium Real Estate';
    
    // In a real implementation, this would download the actual brochure
    const brochureUrl = `assets/brochures/${projectId || 'general'}-brochure.pdf`;
    
    const link = document.createElement('a');
    link.href = brochureUrl;
    link.download = `${projectName.replace(/\s+/g, '-')}-Brochure.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification(`${projectName} brochure download started!`, 'success');
    trackEvent('Brochure', 'Downloaded', projectName);
}

// Book site visit
function bookSiteVisit(projectId) {
    const project = projectsData[projectId];
    const projectName = project ? project.title : 'our projects';
    
    const message = `Hi! I'm interested in booking a site visit for ${projectName}. Please let me know the available dates and times.`;
    const whatsappUrl = `https://wa.me/+91XXXXXXXXXX?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    trackEvent('Site Visit', 'Booking Requested', projectName);
}

// Contact via WhatsApp
function contactWhatsApp(projectId) {
    const project = projectsData[projectId];
    const projectName = project ? project.title : 'your real estate projects';
    
    const message = `Hi! I'm interested in ${projectName}. Could you please provide more information?`;
    const whatsappUrl = `https://wa.me/+91XXXXXXXXXX?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    trackEvent('WhatsApp', 'Contact Initiated', projectName);
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('projectSearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const projectCards = document.querySelectorAll('.project-card');

        projectCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const location = card.querySelector('.project-location').textContent.toLowerCase();
            const description = card.querySelector('.project-description').textContent.toLowerCase();

            if (title.includes(searchTerm) || location.includes(searchTerm) || description.includes(searchTerm)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });

        if (searchTerm) {
            trackEvent('Projects', 'Search', searchTerm);
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize filters
    initializeFilters();

    // Initialize search
    initializeSearch();

    // Add loading states
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });

    // Track page view
    trackEvent('Page', 'Projects Viewed');
});

// Handle modal cleanup
document.getElementById('projectModal').addEventListener('hidden.bs.modal', function () {
    // Clean up any embedded content
    const tour360Container = document.getElementById('tour360Container');
    if (tour360Container) {
        tour360Container.innerHTML = '';
    }
});

document.getElementById('tour360Modal').addEventListener('hidden.bs.modal', function () {
    // Clean up 360 tour iframe
    const tour360Container = document.getElementById('tour360Container');
    if (tour360Container) {
        tour360Container.innerHTML = '<p>Loading...</p>';
    }
});

// Export functions for global use
window.openProjectDetails = openProjectDetails;
window.open360Tour = open360Tour;
window.downloadBrochure = downloadBrochure;
window.bookSiteVisit = bookSiteVisit;
window.contactWhatsApp = contactWhatsApp;
window.initMap = initMap;