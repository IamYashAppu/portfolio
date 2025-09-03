/**
 * Utility Functions for Modern Portfolio Website
 * Helper functions for navigation and general functionality
 */

// ===================================
// PERFORMANCE UTILITIES
// ===================================

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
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

/**
 * Debounce function to delay function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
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

// ===================================
// DOM UTILITIES
// ===================================

/**
 * Check if element is in viewport
 * @param {Element} element - DOM element to check
 * @param {number} threshold - Threshold percentage (0-1)
 * @returns {boolean} True if element is in viewport
 */
function isInViewport(element, threshold = 0.1) {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;
  
  const vertInView = (rect.top <= windowHeight) && ((rect.top + rect.height) >= 0);
  const horInView = (rect.left <= windowWidth) && ((rect.left + rect.width) >= 0);
  
  return (vertInView && horInView);
}

/**
 * Get element's offset from top of document
 * @param {Element} element - DOM element
 * @returns {number} Offset in pixels
 */
function getElementOffset(element) {
  let offsetTop = 0;
  while (element) {
    offsetTop += element.offsetTop;
    element = element.offsetParent;
  }
  return offsetTop;
}

/**
 * Smooth scroll to element with offset
 * @param {Element|string} target - Target element or selector
 * @param {number} offset - Offset in pixels (default: 0)
 * @param {number} duration - Animation duration in ms (default: 800)
 */
function smoothScrollTo(target, offset = 0, duration = 800) {
  const element = typeof target === 'string' ? document.querySelector(target) : target;
  
  if (!element) return;
  
  const targetPosition = getElementOffset(element) - offset;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;
  
  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = ease(timeElapsed, startPosition, distance, duration);
    window.scrollTo(0, run);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  }
  
  // Easing function
  function ease(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }
  
  requestAnimationFrame(animation);
}

// ===================================
// ACCESSIBILITY UTILITIES
// ===================================

/**
 * Check if user prefers reduced motion
 * @returns {boolean} True if reduced motion is preferred
 */
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Trap focus within an element (for modals, menus)
 * @param {Element} element - Container element
 */
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
  );
  
  const firstFocusableElement = focusableElements[0];
  const lastFocusableElement = focusableElements[focusableElements.length - 1];
  
  element.addEventListener('keydown', function(e) {
    const isTabPressed = e.key === 'Tab' || e.keyCode === 9;
    
    if (!isTabPressed) return;
    
    if (e.shiftKey) {
      if (document.activeElement === firstFocusableElement) {
        lastFocusableElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastFocusableElement) {
        firstFocusableElement.focus();
        e.preventDefault();
      }
    }
  });
}

// ===================================
// DEVICE DETECTION
// ===================================

/**
 * Check if device is mobile
 * @returns {boolean} True if mobile device
 */
function isMobile() {
  return window.innerWidth <= 768;
}

/**
 * Check if device is tablet
 * @returns {boolean} True if tablet device
 */
function isTablet() {
  return window.innerWidth > 768 && window.innerWidth <= 1024;
}

/**
 * Check if device is desktop
 * @returns {boolean} True if desktop device
 */
function isDesktop() {
  return window.innerWidth > 1024;
}

/**
 * Get current breakpoint
 * @returns {string} Current breakpoint name
 */
function getCurrentBreakpoint() {
  const width = window.innerWidth;
  if (width <= 640) return 'mobile';
  if (width <= 768) return 'sm';
  if (width <= 1024) return 'md';
  if (width <= 1280) return 'lg';
  return 'xl';
}

// ===================================
// ANIMATION UTILITIES
// ===================================

/**
 * Add animation class with cleanup
 * @param {Element} element - Target element
 * @param {string} animationClass - CSS animation class
 * @param {Function} callback - Optional callback after animation
 */
function animateElement(element, animationClass, callback) {
  if (prefersReducedMotion()) {
    if (callback) callback();
    return;
  }
  
  element.classList.add(animationClass);
  
  function handleAnimationEnd() {
    element.classList.remove(animationClass);
    element.removeEventListener('animationend', handleAnimationEnd);
    if (callback) callback();
  }
  
  element.addEventListener('animationend', handleAnimationEnd);
}

/**
 * Stagger animations for multiple elements
 * @param {NodeList|Array} elements - Elements to animate
 * @param {string} animationClass - CSS animation class
 * @param {number} delay - Delay between animations in ms
 */
function staggerAnimation(elements, animationClass, delay = 100) {
  if (prefersReducedMotion()) return;
  
  elements.forEach((element, index) => {
    setTimeout(() => {
      animateElement(element, animationClass);
    }, index * delay);
  });
}

// ===================================
// PERFORMANCE OPTIMIZATION UTILITIES
// ===================================

/**
 * GPU acceleration helper
 * @param {Element} element - Element to optimize
 */
function enableGPUAcceleration(element) {
  element.style.transform = 'translateZ(0)';
  element.style.backfaceVisibility = 'hidden';
  element.style.perspective = '1000px';
}

/**
 * Will-change management
 * @param {Element} element - Target element
 * @param {string} properties - CSS properties to optimize
 */
function setWillChange(element, properties) {
  element.style.willChange = properties;
}

/**
 * Remove will-change optimization
 * @param {Element} element - Target element
 */
function removeWillChange(element) {
  element.style.willChange = 'auto';
}

/**
 * Create optimized intersection observer
 * @param {Function} callback - Callback function
 * @param {Object} options - Observer options
 * @returns {IntersectionObserver} Observer instance
 */
function createIntersectionObserver(callback, options = {}) {
  const defaultOptions = {
    rootMargin: '50px 0px',
    threshold: 0.1
  };
  
  return new IntersectionObserver(callback, { ...defaultOptions, ...options });
}

/**
 * Animation frame scheduler for performance
 */
class AnimationScheduler {
  constructor() {
    this.tasks = [];
    this.isRunning = false;
  }
  
  add(task, priority = 0) {
    this.tasks.push({ task, priority });
    this.tasks.sort((a, b) => b.priority - a.priority);
    
    if (!this.isRunning) {
      this.start();
    }
  }
  
  start() {
    this.isRunning = true;
    this.tick();
  }
  
  tick() {
    if (this.tasks.length === 0) {
      this.isRunning = false;
      return;
    }
    
    const startTime = performance.now();
    const frameTime = 16.67; // 60fps
    
    while (this.tasks.length > 0 && (performance.now() - startTime) < frameTime) {
      const { task } = this.tasks.shift();
      task();
    }
    
    if (this.tasks.length > 0) {
      requestAnimationFrame(() => this.tick());
    } else {
      this.isRunning = false;
    }
  }
}

/**
 * Lazy loading helper
 * @param {string} selector - Element selector
 * @param {Function} callback - Callback when element is visible
 * @returns {IntersectionObserver} Observer instance
 */
function createLazyLoader(selector, callback) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '100px 0px'
  });
  
  document.querySelectorAll(selector).forEach(element => {
    observer.observe(element);
  });
  
  return observer;
}

/**
 * Performance monitor
 */
class PerformanceMonitor {
  constructor() {
    this.metrics = {
      fps: 0,
      frameTime: 0,
      memoryUsage: 0
    };
    this.lastTime = performance.now();
    this.frameCount = 0;
    this.isMonitoring = false;
  }
  
  start() {
    this.isMonitoring = true;
    this.monitor();
  }
  
  stop() {
    this.isMonitoring = false;
  }
  
  monitor() {
    if (!this.isMonitoring) return;
    
    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastTime;
    
    this.frameCount++;
    this.metrics.frameTime = deltaTime;
    
    if (this.frameCount % 60 === 0) {
      this.metrics.fps = Math.round(1000 / (deltaTime / 60));
      
      if (performance.memory) {
        this.metrics.memoryUsage = Math.round(performance.memory.usedJSHeapSize / 1048576);
      }
      
      this.onMetricsUpdate(this.metrics);
    }
    
    this.lastTime = currentTime;
    requestAnimationFrame(() => this.monitor());
  }
  
  onMetricsUpdate(metrics) {
    // Override this method to handle metrics updates
    console.log('Performance Metrics:', metrics);
  }
}

// ===================================
// GLOBAL INSTANCES
// ===================================

// Create global animation scheduler instance
const globalAnimationScheduler = new AnimationScheduler();

// ===================================
// EXPORT FOR MODULE USAGE
// ===================================

// Make utilities available globally
window.Utils = {
  throttle,
  debounce,
  isInViewport,
  getElementOffset,
  smoothScrollTo,
  prefersReducedMotion,
  trapFocus,
  isMobile,
  isTablet,
  isDesktop,
  getCurrentBreakpoint,
  animateElement,
  staggerAnimation,
  enableGPUAcceleration,
  setWillChange,
  removeWillChange,
  createIntersectionObserver,
  createLazyLoader,
  AnimationScheduler,
  PerformanceMonitor,
  globalAnimationScheduler
};

// If using modules, export functions
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    throttle,
    debounce,
    isInViewport,
    getElementOffset,
    smoothScrollTo,
    prefersReducedMotion,
    trapFocus,
    isMobile,
    isTablet,
    isDesktop,
    getCurrentBreakpoint,
    animateElement,
    staggerAnimation,
    enableGPUAcceleration,
    setWillChange,
    removeWillChange,
    createIntersectionObserver,
    createLazyLoader,
    AnimationScheduler,
    PerformanceMonitor,
    globalAnimationScheduler
  };
}