/**
 * Modern Portfolio Website - Main JavaScript
 * Navigation functionality with smooth scrolling and mobile menu
 */

// ===================================
// NAVIGATION FUNCTIONALITY
// ===================================

class Navigation {
  constructor() {
    this.header = document.querySelector('.header');
    this.navToggle = document.querySelector('.nav-toggle');
    this.navMenu = document.querySelector('.nav-menu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('section[id]');
    
    this.isMenuOpen = false;
    this.scrollThreshold = 100;
    
    this.init();
  }
  
  init() {
    this.bindEvents();
    this.updateActiveSection();
  }
  
  bindEvents() {
    // Scroll event for header background and active section
    window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 16));
    
    // Mobile menu toggle
    if (this.navToggle) {
      this.navToggle.addEventListener('click', this.toggleMobileMenu.bind(this));
    }
    
    // Navigation link clicks
    this.navLinks.forEach(link => {
      link.addEventListener('click', this.handleNavClick.bind(this));
    });
    
    // Close mobile menu on window resize
    window.addEventListener('resize', this.handleResize.bind(this));
    
    // Close mobile menu on escape key
    document.addEventListener('keydown', this.handleKeydown.bind(this));
  }
  
  handleScroll() {
    this.updateHeaderBackground();
    this.updateActiveSection();
  }
  
  updateHeaderBackground() {
    const scrollY = window.scrollY;
    
    if (scrollY > this.scrollThreshold) {
      this.header.classList.add('scrolled');
    } else {
      this.header.classList.remove('scrolled');
    }
  }
  
  updateActiveSection() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    this.sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        // Remove active class from all links
        this.navLinks.forEach(link => link.classList.remove('active'));
        
        // Add active class to current section link
        if (navLink) {
          navLink.classList.add('active');
        }
      }
    });
  }
  
  toggleMobileMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    
    this.navToggle.classList.toggle('active', this.isMenuOpen);
    this.navMenu.classList.toggle('mobile-open', this.isMenuOpen);
    
    // Add show class after a small delay for animation
    if (this.isMenuOpen) {
      setTimeout(() => {
        this.navMenu.classList.add('show');
      }, 10);
      
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden';
      
      // Set focus to first menu item for accessibility
      const firstLink = this.navMenu.querySelector('.nav-link');
      if (firstLink) {
        setTimeout(() => firstLink.focus(), 100);
      }
      
      // Announce menu opening to screen readers
      this.announceToScreenReader('Navigation menu opened');
    } else {
      this.navMenu.classList.remove('show');
      
      // Re-enable body scroll
      document.body.style.overflow = '';
      
      // Return focus to toggle button
      this.navToggle.focus();
      
      // Announce menu closing to screen readers
      this.announceToScreenReader('Navigation menu closed');
    }
    
    // Update ARIA attributes for accessibility
    this.navToggle.setAttribute('aria-expanded', this.isMenuOpen);
    this.navMenu.setAttribute('aria-hidden', !this.isMenuOpen);
  }
  
  closeMobileMenu() {
    if (this.isMenuOpen) {
      this.isMenuOpen = false;
      this.navToggle.classList.remove('active');
      this.navMenu.classList.remove('mobile-open', 'show');
      document.body.style.overflow = '';
      this.navToggle.setAttribute('aria-expanded', 'false');
    }
  }
  
  handleNavClick(event) {
    event.preventDefault();
    
    const targetId = event.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      // Close mobile menu if open
      this.closeMobileMenu();
      
      // Smooth scroll to section
      this.smoothScrollTo(targetSection);
      
      // Update URL without triggering scroll
      history.pushState(null, null, targetId);
    }
  }
  
  smoothScrollTo(target) {
    const headerHeight = this.header.offsetHeight;
    const targetPosition = target.offsetTop - headerHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
  
  handleResize() {
    // Close mobile menu on desktop breakpoint
    if (window.innerWidth >= 768 && this.isMenuOpen) {
      this.closeMobileMenu();
    }
  }
  
  handleKeydown(event) {
    // Close mobile menu on Escape key
    if (event.key === 'Escape' && this.isMenuOpen) {
      this.closeMobileMenu();
    }
  }
  
  // Announce messages to screen readers
  announceToScreenReader(message) {
    const liveRegion = document.getElementById('live-region');
    if (liveRegion) {
      liveRegion.textContent = message;
      
      // Clear after announcement
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 1000);
    }
  }
  
  // Throttle function for performance
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  }
}

// ===================================
// SCROLL PROGRESS INDICATOR
// ===================================

class ScrollProgress {
  constructor() {
    this.progressBar = document.getElementById('scroll-progress');
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (this.progressBar && !this.isReduced) {
      this.init();
    }
  }
  
  init() {
    this.bindEvents();
    this.updateProgress();
  }
  
  bindEvents() {
    window.addEventListener('scroll', this.throttle(this.updateProgress.bind(this), 16), { passive: true });
  }
  
  updateProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    
    if (this.progressBar) {
      this.progressBar.style.transform = `scaleX(${scrollPercentage / 100})`;
    }
  }
  
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  }
}

// ===================================
// INITIALIZATION
// ===================================

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new Navigation();
  new ScrollProgress();
});

// Handle page load with hash in URL
window.addEventListener('load', () => {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      // Small delay to ensure page is fully loaded
      setTimeout(() => {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }, 100);
    }
  }
});