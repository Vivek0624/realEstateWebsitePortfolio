// Preloader with error handling
const loader = Utils.safeQuerySelector('#preloader');
if (loader) {
  window.addEventListener('load', function () {
    loader.style.display = 'none';
  });
}

// Modal functionality with performance optimization
const modal = Utils.safeQuerySelector('.modalmm');
const previews = Utils.safeQuerySelectorAll('.image img');
const original = Utils.safeQuerySelector('.full-img');
const caption = Utils.safeQuerySelector('.caption');

if (modal && original && previews.length > 0) {
  previews.forEach((preview) => {
    preview.addEventListener('click', () => {
      modal.classList.add('open');
      original.classList.add('open');
      
      // Dynamic change text and image with sanitization
      const originalSrc = preview.getAttribute('data-original');
      if (originalSrc) {
        original.src = originalSrc;
      }
      
      const altText = preview.alt;
      if (caption && altText) {
        caption.textContent = Utils.sanitizeInput(altText);
      }
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modalmm')) {
      modal.classList.remove('open');
      original.classList.remove('open');
    }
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