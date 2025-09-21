// Enhanced Lazy Loading Implementation
class LazyLoader {
  constructor() {
    this.imageObserver = null;
    this.videoObserver = null;
    this.init();
  }

  init() {
    if ('IntersectionObserver' in window) {
      this.setupImageObserver();
      this.setupVideoObserver();
      this.observeImages();
      this.observeVideos();
    } else {
      // Fallback for older browsers
      this.loadAllImages();
    }
  }

  setupImageObserver() {
    this.imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.loadImage(entry.target);
          this.imageObserver.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.01
    });
  }

  setupVideoObserver() {
    this.videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.loadVideo(entry.target);
          this.videoObserver.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '100px 0px',
      threshold: 0.01
    });
  }

  observeImages() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
      img.classList.add('lazy');
      this.imageObserver.observe(img);
    });
  }

  observeVideos() {
    const lazyVideos = document.querySelectorAll('video[data-src]');
    lazyVideos.forEach(video => {
      this.videoObserver.observe(video);
    });
  }

  loadImage(img) {
    const src = img.getAttribute('data-src');
    if (!src) return;

    img.onload = () => {
      img.classList.remove('lazy');
      img.classList.add('loaded');
    };

    img.onerror = () => {
      img.classList.add('error');
      console.warn('Failed to load image:', src);
    };

    img.src = src;
    img.removeAttribute('data-src');
  }

  loadVideo(video) {
    const src = video.getAttribute('data-src');
    if (!src) return;

    video.src = src;
    video.removeAttribute('data-src');
    video.load();
  }

  loadAllImages() {
    // Fallback for browsers without IntersectionObserver
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
      this.loadImage(img);
    });
  }
}

// Initialize lazy loading when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new LazyLoader());
} else {
  new LazyLoader();
}

// Convert existing images to lazy loading format
function convertToLazyLoading() {
  const images = document.querySelectorAll('img:not([data-src])');
  images.forEach(img => {
    if (img.src && !img.complete) {
      img.setAttribute('data-src', img.src);
      img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"%3E%3C/svg%3E';
      img.classList.add('lazy');
    }
  });
}