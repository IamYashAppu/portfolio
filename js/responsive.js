/**
 * Responsive Design and Cross-Device Optimization
 * Handles device-specific optimizations, touch interactions, and responsive behavior
 */

// ===================================
// RESPONSIVE MANAGER CLASS
// ===================================

class ResponsiveManager {
  constructor() {
    this.breakpoints = {
      mobile: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1440
    };
    
    this.currentBreakpoint = this.getCurrentBreakpoint();
    this.isTouch = this.detectTouchDevice();
    this.devicePixelRatio = window.devicePixelRatio || 1;
    this.orientation = this.getOrientation();
    
    this.init();
  }
  
  init() {
    this.setupViewportFixes();
    this.bindEvents();
    this.optimizeForDevice();
    this.setupTouchOptimizations();
    this.handleOrientationChange();
  }
  
  bindEvents() {
    // Throttled resize handler
    window.addEventListener('resize', this.throttle(this.handleResize.bind(this), 100));
    
    // Orientation change handler
    window.addEventListener('orientationchange', this.handleOrientationChange.bind(this));
    
    // Touch event handlers
    if (this.isTouch) {
      this.setupTouchEvents();
    }
    
    // Intersection observer for performance
    this.setupIntersectionObserver();
  }
  
  getCurrentBreakpoint() {
    const width = window.innerWidth;
    
    if (width >= this.breakpoints.xxl) return 'xxl';
    if (width >= this.breakpoints.xl) return 'xl';
    if (width >= this.breakpoints.lg) return 'lg';
    if (width >= this.breakpoints.md) return 'md';
    if (width >= this.breakpoints.sm) return 'sm';
    return 'mobile';
  }
  
  detectTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
  }
  
  getOrientation() {
    return window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
  }
  
  setupViewportFixes() {
    // iOS viewport height fix
    if (this.isIOS()) {
      this.fixIOSViewport();
    }
    
    // Android Chrome address bar fix
    if (this.isAndroid()) {
      this.fixAndroidViewport();
    }
  }
  
  isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent);
  }
  
  isAndroid() {
    return /Android/.test(navigator.userAgent);
  }
  
  fixIOSViewport() {
    // Fix for iOS Safari viewport height issues
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    setVH();
    window.addEventListener('resize', this.throttle(setVH, 100));
    
    // Update CSS to use custom property
    const style = document.createElement('style');
    style.textContent = `
      .hero-section {
        min-height: calc(var(--vh, 1vh) * 100);
      }
    `;
    document.head.appendChild(style);
  }
  
  fixAndroidViewport() {
    // Handle Android Chrome address bar
    const updateViewport = () => {
      const viewport = document.querySelector('meta[name=viewport]');
      if (viewport) {
        viewport.setAttribute('content', 
          'width=device-width, initial-scale=1.0, viewport-fit=cover'
        );
      }
    };
    
    updateViewport();
  }
  
  handleResize() {
    const newBreakpoint = this.getCurrentBreakpoint();
    const newOrientation = this.getOrientation();
    
    // Breakpoint change
    if (newBreakpoint !== this.currentBreakpoint) {
      this.onBreakpointChange(this.currentBreakpoint, newBreakpoint);
      this.currentBreakpoint = newBreakpoint;
    }
    
    // Orientation change
    if (newOrientation !== this.orientation) {
      this.onOrientationChange(this.orientation, newOrientation);
      this.orientation = newOrientation;
    }
    
    // Update responsive elements
    this.updateResponsiveElements();
  }
  
  onBreakpointChange(oldBreakpoint, newBreakpoint) {
    document.body.classList.remove(`bp-${oldBreakpoint}`);
    document.body.classList.add(`bp-${newBreakpoint}`);
    
    // Emit custom event
    window.dispatchEvent(new CustomEvent('breakpointChange', {
      detail: { oldBreakpoint, newBreakpoint }
    }));
    
    // Specific optimizations per breakpoint
    this.optimizeForBreakpoint(newBreakpoint);
  }
  
  onOrientationChange(oldOrientation, newOrientation) {
    document.body.classList.remove(`orientation-${oldOrientation}`);
    document.body.classList.add(`orientation-${newOrientation}`);
    
    // Handle landscape mobile optimizations
    if (newOrientation === 'landscape' && this.currentBreakpoint === 'mobile') {
      this.optimizeForLandscapeMobile();
    }
  }
  
  optimizeForDevice() {
    // Add device classes to body
    document.body.classList.add(`bp-${this.currentBreakpoint}`);
    document.body.classList.add(`orientation-${this.orientation}`);
    
    if (this.isTouch) {
      document.body.classList.add('touch-device');
    } else {
      document.body.classList.add('no-touch');
    }
    
    if (this.isIOS()) {
      document.body.classList.add('ios');
    }
    
    if (this.isAndroid()) {
      document.body.classList.add('android');
    }
    
    // High DPI optimizations
    if (this.devicePixelRatio > 1) {
      document.body.classList.add('high-dpi');
    }
  }
  
  optimizeForBreakpoint(breakpoint) {
    switch (breakpoint) {
      case 'mobile':
        this.optimizeForMobile();
        break;
      case 'sm':
        this.optimizeForSmallTablet();
        break;
      case 'md':
        this.optimizeForTablet();
        break;
      case 'lg':
      case 'xl':
      case 'xxl':
        this.optimizeForDesktop();
        break;
    }
  }
  
  optimizeForMobile() {
    // Reduce particle count for performance
    this.updateParticleCount(20);
    
    // Simplify animations
    this.simplifyAnimations(true);
    
    // Optimize images
    this.optimizeImages('mobile');
  }
  
  optimizeForSmallTablet() {
    this.updateParticleCount(40);
    this.simplifyAnimations(false);
    this.optimizeImages('tablet');
  }
  
  optimizeForTablet() {
    this.updateParticleCount(60);
    this.simplifyAnimations(false);
    this.optimizeImages('tablet');
  }
  
  optimizeForDesktop() {
    this.updateParticleCount(100);
    this.simplifyAnimations(false);
    this.optimizeImages('desktop');
  }
  
  optimizeForLandscapeMobile() {
    // Adjust hero section height for landscape mobile
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
      heroSection.style.minHeight = '80vh';
    }
    
    // Reduce navigation height
    const header = document.querySelector('.header');
    if (header) {
      header.style.height = '60px';
    }
  }
  
  setupTouchOptimizations() {
    if (!this.isTouch) return;
    
    // Add touch-friendly classes
    document.body.classList.add('touch-optimized');
    
    // Improve scroll performance
    this.optimizeScrolling();
    
    // Add touch feedback
    this.addTouchFeedback();
    
    // Optimize form inputs
    this.optimizeFormInputs();
  }
  
  setupTouchEvents() {
    // Prevent zoom on double tap for specific elements
    const preventZoomElements = document.querySelectorAll('.cta-button, .nav-link, .contact-card');
    
    preventZoomElements.forEach(element => {
      element.addEventListener('touchend', (e) => {
        e.preventDefault();
        element.click();
      });
    });
    
    // Add swipe gestures for mobile navigation
    this.setupSwipeGestures();
  }
  
  setupSwipeGestures() {
    let startX, startY, endX, endY;
    
    document.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    
    document.addEventListener('touchend', (e) => {
      if (!startX || !startY) return;
      
      endX = e.changedTouches[0].clientX;
      endY = e.changedTouches[0].clientY;
      
      const deltaX = endX - startX;
      const deltaY = endY - startY;
      
      // Horizontal swipe detection
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
          this.handleSwipeRight();
        } else {
          this.handleSwipeLeft();
        }
      }
      
      startX = startY = endX = endY = null;
    }, { passive: true });
  }
  
  handleSwipeRight() {
    // Close mobile menu if open
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navMenu && navMenu.classList.contains('mobile-open')) {
      navToggle.click();
    }
  }
  
  handleSwipeLeft() {
    // Could be used for opening menu or navigating sections
  }
  
  optimizeScrolling() {
    // Enable momentum scrolling on iOS
    document.body.style.webkitOverflowScrolling = 'touch';
    
    // Optimize scroll performance
    const scrollElements = document.querySelectorAll('.nav-menu.mobile-open');
    scrollElements.forEach(element => {
      element.style.webkitOverflowScrolling = 'touch';
    });
  }
  
  addTouchFeedback() {
    // Add visual feedback for touch interactions
    const touchElements = document.querySelectorAll('.cta-button, .nav-link, .skill-item, .project-card, .contact-card');
    
    touchElements.forEach(element => {
      element.addEventListener('touchstart', () => {
        element.classList.add('touch-active');
      }, { passive: true });
      
      element.addEventListener('touchend', () => {
        setTimeout(() => {
          element.classList.remove('touch-active');
        }, 150);
      }, { passive: true });
    });
  }
  
  optimizeFormInputs() {
    const inputs = document.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      // Prevent zoom on iOS
      if (this.isIOS()) {
        input.style.fontSize = '16px';
      }
      
      // Add better touch targets
      input.style.minHeight = '48px';
      input.style.padding = '12px 16px';
    });
  }
  
  updateParticleCount(count) {
    // Update particle system if it exists
    if (window.ParticleSystem) {
      window.ParticleSystem.updateCount(count);
    }
  }
  
  simplifyAnimations(simplify) {
    if (simplify) {
      document.body.classList.add('simplified-animations');
    } else {
      document.body.classList.remove('simplified-animations');
    }
  }
  
  optimizeImages(size) {
    const images = document.querySelectorAll('img[data-responsive]');
    
    images.forEach(img => {
      const baseSrc = img.dataset.src || img.src;
      const extension = baseSrc.split('.').pop();
      const baseName = baseSrc.replace(`.${extension}`, '');
      
      let optimizedSrc;
      switch (size) {
        case 'mobile':
          optimizedSrc = `${baseName}-mobile.${extension}`;
          break;
        case 'tablet':
          optimizedSrc = `${baseName}-tablet.${extension}`;
          break;
        default:
          optimizedSrc = baseSrc;
      }
      
      img.src = optimizedSrc;
    });
  }
  
  setupIntersectionObserver() {
    // Optimize animations based on viewport visibility
    const observerOptions = {
      rootMargin: '50px 0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-viewport');
          
          // Trigger lazy loading or animations
          this.handleElementInView(entry.target);
        } else {
          entry.target.classList.remove('in-viewport');
        }
      });
    }, observerOptions);
    
    // Observe sections and heavy elements
    const elementsToObserve = document.querySelectorAll('section, .skill-category, .project-card');
    elementsToObserve.forEach(element => {
      observer.observe(element);
    });
  }
  
  handleElementInView(element) {
    // Trigger specific optimizations when elements come into view
    if (element.classList.contains('skills-section')) {
      this.animateSkillBars();
    }
    
    if (element.classList.contains('project-card')) {
      this.lazyLoadProjectImages(element);
    }
  }
  
  animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
      setTimeout(() => {
        const width = bar.dataset.width || '0';
        bar.style.width = `${width}%`;
      }, index * 100);
    });
  }
  
  lazyLoadProjectImages(projectCard) {
    const img = projectCard.querySelector('img[data-src]');
    if (img && img.dataset.src) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    }
  }
  
  updateResponsiveElements() {
    // Update any elements that need responsive recalculation
    this.updateNavigationHeight();
    this.updateSectionSpacing();
  }
  
  updateNavigationHeight() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    const height = this.currentBreakpoint === 'mobile' ? '60px' : '80px';
    header.style.height = height;
    
    // Update scroll offset for sections
    document.documentElement.style.setProperty('--header-height', height);
  }
  
  updateSectionSpacing() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
      if (this.currentBreakpoint === 'mobile') {
        section.style.paddingTop = 'var(--space-16)';
        section.style.paddingBottom = 'var(--space-16)';
      } else {
        section.style.paddingTop = 'var(--space-24)';
        section.style.paddingBottom = 'var(--space-24)';
      }
    });
  }
  
  handleOrientationChange() {
    // Handle orientation change with delay to get correct dimensions
    setTimeout(() => {
      this.handleResize();
      
      // Specific landscape mobile optimizations
      if (this.orientation === 'landscape' && this.currentBreakpoint === 'mobile') {
        this.optimizeForLandscapeMobile();
      }
    }, 100);
  }
  
  // Utility methods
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
  
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
}

// ===================================
// PERFORMANCE MONITOR
// ===================================

class PerformanceOptimizer {
  constructor() {
    this.isLowEndDevice = this.detectLowEndDevice();
    this.connectionSpeed = this.getConnectionSpeed();
    
    this.init();
  }
  
  init() {
    if (this.isLowEndDevice) {
      this.applyLowEndOptimizations();
    }
    
    if (this.connectionSpeed === 'slow') {
      this.applySlowConnectionOptimizations();
    }
    
    this.monitorPerformance();
  }
  
  detectLowEndDevice() {
    // Detect based on hardware concurrency and memory
    const cores = navigator.hardwareConcurrency || 1;
    const memory = navigator.deviceMemory || 1;
    
    return cores <= 2 || memory <= 2;
  }
  
  getConnectionSpeed() {
    if ('connection' in navigator) {
      const connection = navigator.connection;
      const effectiveType = connection.effectiveType;
      
      if (effectiveType === 'slow-2g' || effectiveType === '2g') {
        return 'slow';
      } else if (effectiveType === '3g') {
        return 'medium';
      }
    }
    
    return 'fast';
  }
  
  applyLowEndOptimizations() {
    document.body.classList.add('low-end-device');
    
    // Reduce animation complexity
    const style = document.createElement('style');
    style.textContent = `
      .low-end-device .particle-canvas {
        display: none;
      }
      
      .low-end-device .geometric-shapes {
        display: none;
      }
      
      .low-end-device * {
        will-change: auto !important;
      }
      
      .low-end-device .skill-category:hover,
      .low-end-device .project-card:hover {
        transform: none;
      }
    `;
    document.head.appendChild(style);
  }
  
  applySlowConnectionOptimizations() {
    document.body.classList.add('slow-connection');
    
    // Defer non-critical resources
    this.deferNonCriticalResources();
    
    // Optimize images
    this.optimizeImagesForSlowConnection();
  }
  
  deferNonCriticalResources() {
    // Defer animation libraries
    const animationScripts = document.querySelectorAll('script[src*="aos"], script[src*="gsap"]');
    animationScripts.forEach(script => {
      script.setAttribute('defer', '');
    });
  }
  
  optimizeImagesForSlowConnection() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      // Add loading="lazy" if not present
      if (!img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
      }
    });
  }
  
  monitorPerformance() {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const checkPerformance = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        
        if (fps < 30) {
          this.handleLowPerformance();
        }
        
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(checkPerformance);
    };
    
    requestAnimationFrame(checkPerformance);
  }
  
  handleLowPerformance() {
    if (!document.body.classList.contains('performance-mode')) {
      document.body.classList.add('performance-mode');
      
      // Disable heavy animations
      const style = document.createElement('style');
      style.textContent = `
        .performance-mode * {
          animation-duration: 0.1s !important;
          transition-duration: 0.1s !important;
        }
        
        .performance-mode .particle-canvas,
        .performance-mode .geometric-shapes {
          display: none !important;
        }
      `;
      document.head.appendChild(style);
    }
  }
}

// ===================================
// INITIALIZATION
// ===================================

// Initialize responsive manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.responsiveManager = new ResponsiveManager();
  window.performanceOptimizer = new PerformanceOptimizer();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ResponsiveManager,
    PerformanceOptimizer
  };
}