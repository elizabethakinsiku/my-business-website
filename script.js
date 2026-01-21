/**
 * Elizabeth Akinsiku - Portfolio Scripts
 * Handles navigation, time display, and UI interactions
 */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  initNavigation();
  initTimeDisplay();
  initSmoothScroll();
});

/**
 * Navigation functionality
 * Handles mobile menu toggle and active state management
 */
function initNavigation() {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (navToggle && navLinks) {
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      navLinks.classList.toggle('active');
      this.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!navToggle.contains(event.target) && !navLinks.contains(event.target)) {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
  
  // Set active navigation state based on current page
  setActiveNavigation();
}

/**
 * Set the active class on current page navigation link
 */
function setActiveNavigation() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Time display functionality
 * Updates the time display element every second
 */
function initTimeDisplay() {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  
  if (timeElement) {
    updateTime();
    setInterval(updateTime, 1000);
  }
}

/**
 * Update the time display with current local time
 */
function updateTime() {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  
  if (timeElement) {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const timeString = hours + ':' + minutes + ':' + seconds;
    
    timeElement.textContent = timeString;
  }
}

/**
 * Smooth scrolling for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      
      if (targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

/**
 * Add scroll effect to navbar
 */
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
      navbar.style.padding = '0.75rem 2rem';
    } else {
      navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
      navbar.style.padding = '1rem 2rem';
    }
  }
});

/**
 * Intersection Observer for scroll animations
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.skill-card, .interest-card, .about-section, .faq-item');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(function(element) {
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(element);
    });
  }
}

// Initialize scroll animations after page load
window.addEventListener('load', initScrollAnimations);