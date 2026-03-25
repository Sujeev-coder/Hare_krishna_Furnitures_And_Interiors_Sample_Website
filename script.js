// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

// ===== GALLERY IMAGES =====
const galleryImages = [
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85',
  'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1200&q=85',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=85',
  'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&q=85'
];

let currentImageIndex = 0;

// ===== NAVBAR SCROLL EFFECT =====
let lastScrollY = 0;

function handleScroll() {
  const scrollY = window.scrollY;

  // Add/remove scrolled class for glassmorphism
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScrollY = scrollY;
}

window.addEventListener('scroll', handleScroll, { passive: true });

// ===== MOBILE MENU =====
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ===== SCROLL REVEAL ANIMATION =====
function revealElements() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('revealed');
    }
  });
}

window.addEventListener('scroll', revealElements, { passive: true });
window.addEventListener('load', revealElements);

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      const navHeight = navbar.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===== LIGHTBOX =====
function openLightbox(index) {
  currentImageIndex = index;
  lightboxImg.src = galleryImages[index];
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  // Clear image after transition
  setTimeout(() => {
    lightboxImg.src = '';
  }, 300);
}

function navigateLightbox(direction) {
  currentImageIndex += direction;

  // Wrap around
  if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
  if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;

  // Animate transition
  lightboxImg.style.opacity = '0';
  lightboxImg.style.transform = 'scale(0.95)';

  setTimeout(() => {
    lightboxImg.src = galleryImages[currentImageIndex];
    lightboxImg.style.opacity = '1';
    lightboxImg.style.transform = 'scale(1)';
  }, 200);
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) {
    closeLightbox();
  }
  if (e.key === 'ArrowLeft' && lightbox.classList.contains('active')) {
    navigateLightbox(-1);
  }
  if (e.key === 'ArrowRight' && lightbox.classList.contains('active')) {
    navigateLightbox(1);
  }
});

// Close lightbox on backdrop click
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// ===== PARALLAX HERO =====
function parallaxHero() {
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg && window.scrollY < window.innerHeight) {
    heroBg.style.transform = `translateY(${window.scrollY * 0.3}px) scale(1.1)`;
  }
}

window.addEventListener('scroll', parallaxHero, { passive: true });

// ===== ACTIVE NAV LINK HIGHLIGHT =====
function highlightNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

    if (navLink) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-links a').forEach(link => link.style.color = '');
        navLink.style.color = 'var(--color-accent)';
      }
    }
  });
}

window.addEventListener('scroll', highlightNavLink, { passive: true });

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('.hero-stat-number');
  counters.forEach(counter => {
    const text = counter.textContent;

    // Only animate if it contains a number
    const match = text.match(/(\d+)/);
    if (match && !counter.dataset.animated) {
      const target = parseInt(match[1]);
      const prefix = text.substring(0, text.indexOf(match[1]));
      const suffix = text.substring(text.indexOf(match[1]) + match[1].length);
      let current = 0;
      const duration = 2000;
      const step = target / (duration / 16);

      counter.dataset.animated = 'true';

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = prefix + Math.floor(current) + suffix;
      }, 16);
    }
  });
}

// Trigger counter animation when hero is in view
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(animateCounters, 1200);
      heroObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  heroObserver.observe(heroStats);
}

// ===== PERFORMANCE: REQUEST ANIMATION FRAME =====
let ticking = false;

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      handleScroll();
      revealElements();
      highlightNavLink();
      parallaxHero();
      ticking = false;
    });
    ticking = true;
  }
}

// Replace individual scroll listeners with optimized version
window.removeEventListener('scroll', handleScroll);
window.removeEventListener('scroll', revealElements);
window.removeEventListener('scroll', highlightNavLink);
window.removeEventListener('scroll', parallaxHero);
window.addEventListener('scroll', onScroll, { passive: true });

// ===== INITIAL CALLS =====
document.addEventListener('DOMContentLoaded', () => {
  handleScroll();
  revealElements();
  highlightNavLink();
});
