document.addEventListener('DOMContentLoaded', function () {

  // 1. XỬ LÝ MENU MOBILE
  const menuToggle = document.querySelector('#mobile-menu');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
      // Toggle class 'active' cho menu (để ẩn/hiện)
      navLinks.classList.toggle('active');
      // Toggle class 'is-active' cho nút (để tạo hiệu ứng xoay thành dấu X)
      menuToggle.classList.toggle('is-active');
    });

    // Đóng menu khi bấm vào 1 link trên mobile
    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        // Chỉ đóng menu nếu đang ở chế độ mobile (menu-toggle hiển thị)
        if (window.getComputedStyle(menuToggle).display !== 'none') {
          navLinks.classList.remove('active');
          menuToggle.classList.remove('is-active');
        }
      });
    });
  }

  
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