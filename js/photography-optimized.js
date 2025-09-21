// Preloader with error handling
const loader = Utils.safeQuerySelector('#preloader');
if (loader) {
  window.addEventListener('load', function () {
    loader.style.display = 'none';
  });
}

// Scrolling Animation with error handling
const btnScrollTo = Utils.safeQuerySelector('.btn--scroll-to');
const section1 = Utils.safeQuerySelector('#features');

if (btnScrollTo && section1) {
  btnScrollTo.addEventListener('click', function (e) {
    e.preventDefault();
    section1.scrollIntoView({ behavior: 'smooth' });
  });
}

// Swiper initialization with error handling
let swiper;
if (typeof Swiper !== 'undefined') {
  swiper = new Swiper('.swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    scrollbar: {
      el: '.swiper-scrollbar',
    },
  });
}

// Video player functionality with security improvements
const videoPlayer = Utils.safeQuerySelector('#videoPlayer');
const myVideo = Utils.safeQuerySelector('#myVideo');

function stopVideo() {
  if (!videoPlayer || !myVideo) return;
  
  videoPlayer.style.display = 'none';
  
  // Stop YouTube video safely
  const url = myVideo.getAttribute('src');
  if (url) {
    myVideo.setAttribute('src', '');
    myVideo.setAttribute('src', url);
  }
}

function playVideo(file) {
  if (!videoPlayer || !myVideo) return;
  
  // Sanitize input and validate allowed video IDs
  const allowedVideos = {
    'a1': 'stt0yRjAHXk',
    'a2': 'KPNxtaPZ8cI',
    'a3': 'ZVc0Qef8ikA',
    'a4': 'fIzQtyMKA9c'
  };
  
  const videoId = allowedVideos[file];
  if (videoId) {
    myVideo.src = `https://www.youtube.com/embed/${videoId}`;
    videoPlayer.style.display = 'block';
  } else {
    console.warn('Invalid video file requested:', file);
  }
}

// Filter Image Gallery with performance optimization
const filterItem = Utils.safeQuerySelector('.items');
const filterImg = Utils.safeQuerySelectorAll('.image');

if (filterItem && filterImg.length > 0) {
  window.addEventListener('load', () => {
    filterItem.addEventListener('click', (selectedItem) => {
      if (selectedItem.target.classList.contains('item')) {
        const activeItem = filterItem.querySelector('.active');
        if (activeItem) activeItem.classList.remove('active');
        
        selectedItem.target.classList.add('active');
        const filterName = selectedItem.target.getAttribute('data-name');
        
        filterImg.forEach((image) => {
          const filterImages = image.getAttribute('data-name');
          if (filterImages === filterName || filterName === 'all') {
            image.classList.remove('hide');
            image.classList.add('show');
          } else {
            image.classList.remove('show');
            image.classList.add('hide');
          }
        });
      }
    });
    
    // Add click handlers for preview
    filterImg.forEach((image, index) => {
      image.setAttribute('onclick', `preview(this)`);
    });
  });
}

// Fullscreen image preview with security improvements
const previewBox = Utils.safeQuerySelector('.preview-box');
const categoryName = previewBox ? previewBox.querySelector('.previewTitle p') : null;
const previewImg = previewBox ? previewBox.querySelector('img') : null;
const closeIcon = previewBox ? previewBox.querySelector('.icon') : null;
const shadow = Utils.safeQuerySelector('.previewShadow');
const body = document.body;

function preview(element) {
  if (!previewBox || !previewImg || !categoryName || !shadow) return;
  
  // Prevent scroll
  body.style.overflow = 'hidden';
  
  const img = element.querySelector('img');
  if (!img) return;
  
  const selectedPrevImg = img.src;
  const selectedImgCategory = element.getAttribute('data-name');
  
  // Sanitize content
  categoryName.textContent = Utils.sanitizeInput(selectedImgCategory || 'Unknown');
  previewImg.src = selectedPrevImg;
  
  previewBox.classList.add('previewShow');
  shadow.classList.add('shadowShow');
  
  // Close handler
  if (closeIcon) {
    closeIcon.onclick = () => {
      previewBox.classList.remove('previewShow');
      shadow.classList.remove('shadowShow');
      body.style.overflow = 'scroll';
    };
  }
}

// Make functions globally available
window.stopVideo = stopVideo;
window.playVideo = playVideo;
window.preview = preview;