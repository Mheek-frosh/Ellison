/**
 * Ellison - Main JavaScript
 * Carousel, Promo Banner, Mobile Nav
 */

document.addEventListener('DOMContentLoaded', function() {
  initCarousel();
  initPromoBanner();
  initMobileNav();
  initContactForm();
});

// Hero Carousel
function initCarousel() {
  const carousel = document.querySelector('.hero-carousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.hero-slide');
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');
  const dotsContainer = carousel.querySelector('.carousel-dots');

  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoplayInterval;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === currentIndex));
    
    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.carousel-dot');
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
    }
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function prevSlide() {
    showSlide(currentIndex - 1);
  }

  // Create dots
  if (dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      dot.addEventListener('click', () => {
        showSlide(i);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });

  // Pause on hover
  carousel.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
  carousel.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
}

// Promotional Banner Close
function initPromoBanner() {
  const banner = document.querySelector('.promo-banner');
  const closeBtn = document.querySelector('.promo-close');

  if (!banner || !closeBtn) return;

  const storageKey = 'ellison_promo_closed';

  if (localStorage.getItem(storageKey)) {
    banner.style.display = 'none';
  }

  closeBtn.addEventListener('click', function() {
    banner.style.transition = 'opacity 0.3s';
    banner.style.opacity = '0';
    setTimeout(() => {
      banner.style.display = 'none';
      localStorage.setItem(storageKey, '1');
    }, 300);
  });
}

// Mobile Navigation Toggle
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', function() {
    nav.classList.toggle('active');
    toggle.setAttribute('aria-expanded', nav.classList.contains('active'));
  });

  // Close on link click (for anchor/scroll)
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('active'));
  });
}

// Contact Form AJAX
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    const formData = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      body: formData
    })
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        form.reset();
        alert(data.message);
      } else {
        alert(data.message || 'Something went wrong. Please try again.');
      }
    })
    .catch(() => alert('Connection error. Please try calling us instead.'))
    .finally(() => {
      btn.textContent = originalText;
      btn.disabled = false;
    });
  });
}
