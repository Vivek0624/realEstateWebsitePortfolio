// Real Estate Website JavaScript Functions

// EMI Calculator
function calculateEMI() {
    const propertyValue = parseFloat(document.getElementById('propertyValue').value);
    const downPaymentPercent = parseFloat(document.getElementById('downPayment').value);
    const loanTenure = parseFloat(document.getElementById('loanTenure').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value);

    // Validation
    if (!propertyValue || !downPaymentPercent || !loanTenure || !interestRate) {
        alert('Please fill all fields');
        return;
    }

    // Calculate loan amount
    const downPaymentAmount = (propertyValue * downPaymentPercent) / 100;
    const loanAmount = propertyValue - downPaymentAmount;

    // Calculate EMI using formula: EMI = [P x R x (1+R)^N] / [(1+R)^N-1]
    const monthlyRate = interestRate / (12 * 100);
    const numberOfMonths = loanTenure * 12;

    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths)) / 
                (Math.pow(1 + monthlyRate, numberOfMonths) - 1);

    const totalAmount = emi * numberOfMonths;
    const totalInterest = totalAmount - loanAmount;

    // Display results
    document.getElementById('emiResult').textContent = `₹${Math.round(emi).toLocaleString('en-IN')}`;
    document.getElementById('totalInterest').textContent = `₹${Math.round(totalInterest).toLocaleString('en-IN')}`;
    document.getElementById('totalAmount').textContent = `₹${Math.round(totalAmount).toLocaleString('en-IN')}`;

    // Track calculator usage
    trackEvent('Calculator', 'EMI Calculated', propertyValue);
}

// WhatsApp Chat Widget
function toggleWhatsAppChat() {
    const chatWidget = document.getElementById('whatsapp-chat');
    const isVisible = chatWidget.style.display === 'block';
    
    if (isVisible) {
        chatWidget.style.display = 'none';
    } else {
        chatWidget.style.display = 'block';
        trackEvent('WhatsApp', 'Chat Opened');
    }
}

// Download Brochure Function
function downloadBrochure() {
    // In a real implementation, this would trigger a PDF download
    const brochureUrl = 'assets/brochure.pdf';
    
    // Create a temporary link and trigger download
    const link = document.createElement('a');
    link.href = brochureUrl;
    link.download = 'Premium-Real-Estate-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    trackEvent('Brochure', 'Downloaded');
    
    // Show success message
    showNotification('Brochure download started!', 'success');
}

// Price Trend Chart
function initializePriceChart() {
    const ctx = document.getElementById('priceChart');
    if (!ctx) return;

    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['2020', '2021', '2022', '2023', '2024'],
            datasets: [{
                label: 'Property Price (₹ per sq ft)',
                data: [4500, 4800, 5200, 5800, 6200],
                borderColor: '#ff6b6b',
                backgroundColor: 'rgba(255, 107, 107, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }, {
                label: 'ROI %',
                data: [8, 12, 15, 18, 22],
                borderColor: '#25d366',
                backgroundColor: 'rgba(37, 211, 102, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Property Price Trends & ROI Analysis'
                },
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Price (₹ per sq ft)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'ROI (%)'
                    },
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            }
        }
    });
}

// Lead Generation Form Handler
function handleLeadForm(formData) {
    const leadData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        interest: formData.get('interest'),
        message: formData.get('message'),
        source: 'website',
        timestamp: new Date().toISOString()
    };

    // Send to CRM (replace with actual API endpoint)
    fetch('/api/leads', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(leadData)
    })
    .then(response => response.json())
    .then(data => {
        showNotification('Thank you! We will contact you soon.', 'success');
        trackEvent('Lead', 'Form Submitted', leadData.interest);
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Something went wrong. Please try again.', 'error');
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <span class="notification__message">${message}</span>
            <button class="notification__close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Analytics Tracking
function trackEvent(category, action, label = '', value = 0) {
    // Google Analytics 4 tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value
        });
    }
    
    // Facebook Pixel tracking
    if (typeof fbq !== 'undefined') {
        fbq('track', action, {
            category: category,
            label: label
        });
    }
    
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Lazy Loading for Images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Form Validation
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        const value = field.value.trim();
        const errorElement = field.parentElement.querySelector('.error-message');
        
        // Remove existing error message
        if (errorElement) {
            errorElement.remove();
        }
        
        // Remove error class
        field.classList.remove('error');
        
        if (!value) {
            showFieldError(field, 'This field is required');
            isValid = false;
        } else if (field.type === 'email' && !isValidEmail(value)) {
            showFieldError(field, 'Please enter a valid email address');
            isValid = false;
        } else if (field.type === 'tel' && !isValidPhone(value)) {
            showFieldError(field, 'Please enter a valid phone number');
            isValid = false;
        }
    });
    
    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    field.parentElement.appendChild(errorElement);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize price chart
    initializePriceChart();
    
    // Initialize lazy loading
    initializeLazyLoading();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Auto-show WhatsApp chat after 30 seconds
    setTimeout(() => {
        if (!localStorage.getItem('whatsapp-chat-shown')) {
            toggleWhatsAppChat();
            localStorage.setItem('whatsapp-chat-shown', 'true');
        }
    }, 30000);
    
    // Handle contact forms
    const contactForms = document.querySelectorAll('.contact-form');
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                const formData = new FormData(this);
                handleLeadForm(formData);
                this.reset();
            }
        });
    });
    
    // Track page view
    trackEvent('Page', 'View', window.location.pathname);
    
    // Track scroll depth
    let maxScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            if (maxScroll % 25 === 0) { // Track at 25%, 50%, 75%, 100%
                trackEvent('Scroll', 'Depth', `${maxScroll}%`);
            }
        }
    });
});

// Service Worker Registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for global use
window.calculateEMI = calculateEMI;
window.toggleWhatsAppChat = toggleWhatsAppChat;
window.downloadBrochure = downloadBrochure;
window.trackEvent = trackEvent;