// Blog Page JavaScript

// Blog filtering functionality
function initializeBlogFilters() {
    const filterButtons = document.querySelectorAll('.category-btn');
    const blogCards = document.querySelectorAll('.blog-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.category;
            
            // Filter blog posts
            blogCards.forEach(card => {
                const category = card.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.classList.add('fade-in');
                } else {
                    card.classList.add('hidden');
                }
            });

            // Track filter usage
            trackEvent('Blog', 'Filter Applied', filter);
        });
    });
}

// Newsletter subscription
function initializeNewsletter() {
    const subscriptionForm = document.querySelector('.subscription-form');
    
    if (subscriptionForm) {
        subscriptionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (validateEmail(email)) {
                subscribeToNewsletter(email);
                emailInput.value = '';
                showNotification('Thank you for subscribing to our newsletter!', 'success');
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
}

// Newsletter subscription handler
function subscribeToNewsletter(email) {
    const subscriptionData = {
        email: email,
        source: 'blog_page',
        timestamp: new Date().toISOString(),
        interests: ['real_estate_updates', 'market_trends', 'investment_tips']
    };

    // Send to newsletter service (replace with actual API endpoint)
    fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(subscriptionData)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Newsletter subscription successful:', data);
        trackEvent('Newsletter', 'Subscribed', email);
    })
    .catch(error => {
        console.error('Newsletter subscription error:', error);
        showNotification('Subscription failed. Please try again.', 'error');
    });
}

// Load more posts functionality
function initializeLoadMore() {
    const loadMoreBtn = document.querySelector('.load-more-btn');
    let currentPage = 1;
    const postsPerPage = 6;

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.innerHTML = '<span class="loading"></span> Loading...';
            this.disabled = true;

            // Simulate API call to load more posts
            setTimeout(() => {
                loadMorePosts(currentPage + 1);
                currentPage++;
                
                this.innerHTML = 'Load More Posts';
                this.disabled = false;
                
                // Hide button if no more posts
                if (currentPage >= 3) { // Assuming 3 pages total
                    this.style.display = 'none';
                }
            }, 1000);
        });
    }
}

// Load more posts from API
function loadMorePosts(page) {
    // Mock data for additional posts
    const mockPosts = [
        {
            id: 7,
            title: "Understanding RERA: A Complete Guide for Home Buyers",
            category: "investment-tips",
            date: "November 20, 2024",
            excerpt: "Learn everything about RERA regulations and how they protect home buyers' interests.",
            image: "img/ck/Home/112.jpg",
            author: "Amit Kumar",
            authorImage: "img/people/img3.jpg",
            views: "1.5k",
            likes: "112"
        },
        {
            id: 8,
            title: "Sustainable Building Practices in Modern Real Estate",
            category: "market-trends",
            date: "November 18, 2024",
            excerpt: "How green building practices are shaping the future of real estate development.",
            image: "img/ck/Home/113.jpg",
            author: "Priya Patel",
            authorImage: "img/people/img2.jpg",
            views: "987",
            likes: "78"
        },
        {
            id: 9,
            title: "Business Plaza: Grand Opening Celebration",
            category: "news",
            date: "November 15, 2024",
            excerpt: "Join us for the grand opening celebration of our latest commercial project.",
            image: "img/ck/Home/114.jpg",
            author: "Admin",
            authorImage: "img/people/img1.jpg",
            views: "2.8k",
            likes: "234"
        }
    ];

    const postsGrid = document.querySelector('.posts-grid');
    
    mockPosts.forEach(post => {
        const postElement = createBlogCard(post);
        postsGrid.appendChild(postElement);
        
        // Add animation
        setTimeout(() => {
            postElement.classList.add('fade-in');
        }, 100);
    });

    trackEvent('Blog', 'Load More', `Page ${page}`);
}

// Create blog card element
function createBlogCard(post) {
    const article = document.createElement('article');
    article.className = 'blog-card';
    article.dataset.category = post.category;
    
    article.innerHTML = `
        <div class="blog-image">
            <img src="${post.image}" alt="${post.title}" loading="lazy">
            <div class="blog-overlay">
                <a href="#" class="read-more-btn">Read More</a>
            </div>
        </div>
        <div class="blog-content">
            <div class="post-meta">
                <span class="post-category">${formatCategory(post.category)}</span>
                <span class="post-date">${post.date}</span>
            </div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <div class="post-footer">
                <div class="author-info">
                    <img src="${post.authorImage}" alt="Author" class="author-avatar">
                    <span class="author-name">${post.author}</span>
                </div>
                <div class="post-stats">
                    <span><i class="fas fa-eye"></i> ${post.views}</span>
                    <span><i class="fas fa-heart"></i> ${post.likes}</span>
                </div>
            </div>
        </div>
    `;
    
    return article;
}

// Format category for display
function formatCategory(category) {
    const categoryMap = {
        'market-trends': 'Market Trends',
        'investment-tips': 'Investment Tips',
        'project-updates': 'Project Updates',
        'news': 'News & Events'
    };
    
    return categoryMap[category] || category;
}

// Blog search functionality
function initializeBlogSearch() {
    const searchInput = document.getElementById('blogSearch');
    
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const searchTerm = this.value.toLowerCase().trim();
            
            searchTimeout = setTimeout(() => {
                searchBlogPosts(searchTerm);
                if (searchTerm) {
                    trackEvent('Blog', 'Search', searchTerm);
                }
            }, 300);
        });
    }
}

// Search blog posts
function searchBlogPosts(searchTerm) {
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const excerpt = card.querySelector('p').textContent.toLowerCase();
        const category = card.querySelector('.post-category').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || excerpt.includes(searchTerm) || category.includes(searchTerm)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// Social sharing functionality
function initializeSocialSharing() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.dataset.platform;
            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent(document.title);
            
            let shareUrl = '';
            
            switch(platform) {
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
                    break;
                case 'linkedin':
                    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                    break;
                case 'whatsapp':
                    shareUrl = `https://wa.me/?text=${title} ${url}`;
                    break;
            }
            
            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
                trackEvent('Blog', 'Share', platform);
            }
        });
    });
}

// Reading time calculator
function calculateReadingTime() {
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        const content = card.querySelector('p').textContent;
        const wordCount = content.split(' ').length;
        const readingTime = Math.ceil(wordCount / 200); // Average reading speed: 200 words per minute
        
        const readingTimeElement = document.createElement('span');
        readingTimeElement.className = 'reading-time';
        readingTimeElement.innerHTML = `<i class="fas fa-clock"></i> ${readingTime} min read`;
        
        const postMeta = card.querySelector('.post-meta');
        postMeta.appendChild(readingTimeElement);
    });
}

// Blog analytics
function trackBlogEngagement() {
    const blogCards = document.querySelectorAll('.blog-card');
    
    // Track blog card views using Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const title = card.querySelector('h3').textContent;
                trackEvent('Blog', 'Card Viewed', title);
                observer.unobserve(card);
            }
        });
    }, { threshold: 0.5 });
    
    blogCards.forEach(card => {
        observer.observe(card);
    });
}

// Initialize blog comments (if needed)
function initializeBlogComments() {
    // This would integrate with a commenting system like Disqus, Facebook Comments, etc.
    // For now, we'll just track comment interactions
    
    const commentButtons = document.querySelectorAll('.comment-btn');
    
    commentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const postTitle = this.closest('.blog-card').querySelector('h3').textContent;
            trackEvent('Blog', 'Comment Clicked', postTitle);
        });
    });
}

// Email validation helper
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Initialize all blog functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize blog filters
    initializeBlogFilters();
    
    // Initialize newsletter subscription
    initializeNewsletter();
    
    // Initialize load more functionality
    initializeLoadMore();
    
    // Initialize blog search
    initializeBlogSearch();
    
    // Initialize social sharing
    initializeSocialSharing();
    
    // Calculate reading times
    calculateReadingTime();
    
    // Track blog engagement
    trackBlogEngagement();
    
    // Initialize comments
    initializeBlogComments();
    
    // Add loading animations
    const blogCards = document.querySelectorAll('.blog-card');
    blogCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });
    
    // Track page view
    trackEvent('Page', 'Blog Viewed');
});

// Export functions for global use
window.subscribeToNewsletter = subscribeToNewsletter;
window.searchBlogPosts = searchBlogPosts;