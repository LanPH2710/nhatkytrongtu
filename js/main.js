document.addEventListener('DOMContentLoaded', function () {
  // Fade-in effect for elements with .main-content
  const fadeEls = document.querySelectorAll('.main-content > *, .main-content section, .main-content article, .main-content ul, .main-content pre');
  const fadeInClass = 'fade-in';

  function fadeInOnScroll() {
    fadeEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        el.classList.add(fadeInClass);
      }
    });
  }

  // Initial check
  fadeInOnScroll();
  // On scroll
  window.addEventListener('scroll', fadeInOnScroll);

  // Add fade-in CSS via JS if not present
  if (!document.getElementById('fade-in-style')) {
    const style = document.createElement('style');
    style.id = 'fade-in-style';
    style.innerHTML = `
      .fade-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
        transition: opacity 1.2s cubic-bezier(.4,0,.2,1), transform 1.2s cubic-bezier(.4,0,.2,1);
      }
      .main-content > *, .main-content section, .main-content article, .main-content ul, .main-content pre {
        opacity: 0;
        transform: translateY(40px);
        transition: opacity 1.2s cubic-bezier(.4,0,.2,1), transform 1.2s cubic-bezier(.4,0,.2,1);
      }
    `;
    document.head.appendChild(style);
  }
});