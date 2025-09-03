/**
 * Accessibility Features and Motion Preferences
 * Handles keyboard navigation, screen reader support, and reduced motion
 */

// ===================================
// ACCESSIBILITY MANAGER
// ===================================

class AccessibilityManager {
  constructor() {
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
    this.liveRegion = document.getElementById('live-region');
    this.focusableElements = [];
    this.currentFocusIndex = -1;
    
    this.init();
  }
  
  init() {
    this.setupMotionPreferences();
    this.setupKeyboardNavigation();
    this.setupFocusManagement();
    this.setupScreenReaderSupport();
    this.setupSkipNavigation();
    this.setupMobileAccessibility();
    this.bindEvents();
  }
  
  // ===================================
  // MOTION PREFERENCES
  // ===================================
  
  setupMotionPreferences() {
    // Add class to body for CSS targeting
    if (this.prefersReducedMotion) {
      document.body.classList.add('reduce-motion');
      this.disableAnimations();
    }
    
    // Listen for changes in motion preferences
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionQuery.addEventListener('change', (e) => {
      this.prefersReducedMotion = e.matches;
      if (e.matches) {
        document.body.classList.add('reduce-motion');
        this.disableAnimations();
      } else {
        document.body.classList.remove('reduce-motion');
        this.enableAnimations();
      }
    });
  }
  
  disableAnimations() {
    // Disable GSAP animations
    if (typeof gsap !== 'undefined') {
      gsap.globalTimeline.pause();
      gsap.set('*', { clearProps: 'all' });
    }
    
    // Disable AOS animations
    if (typeof AOS !== 'undefined') {
      AOS.refresh();
    }
    
    // Show all content immediately
    const animatedElements = document.querySelectorAll('[data-aos], .fade-in, .slide-up, .slide-down, .slide-left, .slide-right');
    animatedElements.forEach(element => {
      element.style.opacity = '1';
      element.style.transform = 'none';
      element.style.animation = 'none';
    });
    
    // Set skill bars to full width immediately
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
      const width = bar.getAttribute('data-width');
      if (width) {
        bar.style.width = width + '%';
      }
    });
    
    // Disable particle canvas
    const particleCanvas = document.getElementById('particle-canvas');
    if (particleCanvas) {
      particleCanvas.style.display = 'none';
    }
    
    // Disable geometric shapes
    const geometricShapes = document.querySelector('.geometric-shapes');
    if (geometricShapes) {
      geometricShapes.style.display = 'none';
    }
    
    this.announceToScreenReader('Animations have been disabled based on your motion preferences.');
  }
  
  enableAnimations() {
    // Re-enable GSAP animations
    if (typeof gsap !== 'undefined') {
      gsap.globalTimeline.play();
    }
    
    // Re-enable particle canvas
    const particleCanvas = document.getElementById('particle-canvas');
    if (particleCanvas) {
      particleCanvas.style.display = 'block';
    }
    
    // Re-enable geometric shapes
    const geometricShapes = document.querySelector('.geometric-shapes');
    if (geometricShapes) {
      geometricShapes.style.display = 'block';
    }
    
    this.announceToScreenReader('Animations have been enabled.');
  }
  
  // ===================================
  // KEYBOARD NAVIGATION
  // ===================================
  
  setupKeyboardNavigation() {
    // Make interactive elements keyboard accessible
    this.makeElementsKeyboardAccessible();
    
    // Setup roving tabindex for card grids
    this.setupRovingTabindex('.projects-grid .project-card');
    this.setupRovingTabindex('.skills-grid .skill-category');
    this.setupRovingTabindex('.certifications-grid .certification-card');
    
    // Setup keyboard shortcuts
    this.setupKeyboardShortcuts();
  }
  
  makeElementsKeyboardAccessible() {
    // Add tabindex to interactive cards
    const interactiveCards = document.querySelectorAll(
      '.project-card, .certification-card, .skill-category, .achievement-item'
    );
    
    interactiveCards.forEach((card, index) => {
      if (!card.hasAttribute('tabindex')) {
        card.setAttribute('tabindex', index === 0 ? '0' : '-1');
      }
      
      // Add keyboard event listeners
      card.addEventListener('keydown', this.handleCardKeydown.bind(this));
      card.addEventListener('focus', this.handleCardFocus.bind(this));
    });
    
    // Add keyboard support for skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', `${item.querySelector('.skill-name')?.textContent} skill level`);
      
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      });
    });
  }
  
  setupRovingTabindex(selector) {
    const elements = document.querySelectorAll(selector);
    if (elements.length === 0) return;
    
    elements.forEach((element, index) => {
      element.setAttribute('tabindex', index === 0 ? '0' : '-1');
      
      element.addEventListener('keydown', (e) => {
        let targetIndex = -1;
        
        switch (e.key) {
          case 'ArrowRight':
          case 'ArrowDown':
            e.preventDefault();
            targetIndex = (index + 1) % elements.length;
            break;
          case 'ArrowLeft':
          case 'ArrowUp':
            e.preventDefault();
            targetIndex = (index - 1 + elements.length) % elements.length;
            break;
          case 'Home':
            e.preventDefault();
            targetIndex = 0;
            break;
          case 'End':
            e.preventDefault();
            targetIndex = elements.length - 1;
            break;
        }
        
        if (targetIndex !== -1) {
          elements[index].setAttribute('tabindex', '-1');
          elements[targetIndex].setAttribute('tabindex', '0');
          elements[targetIndex].focus();
        }
      });
    });
  }
  
  handleCardKeydown(e) {
    const card = e.currentTarget;
    
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      
      // Simulate click for project cards
      if (card.classList.contains('project-card')) {
        const button = card.querySelector('button, a');
        if (button) {
          button.click();
        }
      }
      
      // Handle other card types
      if (card.classList.contains('certification-card')) {
        card.click();
      }
    }
  }
  
  handleCardFocus(e) {
    const card = e.currentTarget;
    
    // Announce card content to screen readers
    if (card.classList.contains('project-card')) {
      const title = card.querySelector('.project-title')?.textContent;
      const description = card.querySelector('.project-description')?.textContent;
      if (title) {
        this.announceToScreenReader(`Project: ${title}. ${description || ''}`);
      }
    }
  }
  
  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Skip if user is typing in an input
      if (e.target.matches('input, textarea, select')) return;
      
      // Alt + number keys for quick navigation
      if (e.altKey && !e.ctrlKey && !e.shiftKey) {
        const shortcuts = {
          '1': '#home',
          '2': '#about',
          '3': '#skills',
          '4': '#projects',
          '5': '#certifications',
          '6': '#achievements',
          '7': '#contact'
        };
        
        const target = shortcuts[e.key];
        if (target) {
          e.preventDefault();
          this.navigateToSection(target);
        }
      }
      
      // Escape key to close modals
      if (e.key === 'Escape') {
        this.closeModals();
      }
    });
  }
  
  // ===================================
  // FOCUS MANAGEMENT
  // ===================================
  
  setupFocusManagement() {
    // Track focusable elements
    this.updateFocusableElements();
    
    // Setup focus trapping for modals
    this.setupModalFocusTrapping();
    
    // Setup focus restoration
    this.setupFocusRestoration();
  }
  
  updateFocusableElements() {
    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'textarea:not([disabled])',
      'select:not([disabled])',
      '[tabindex]:not([tabindex="-1"])'
    ].join(', ');
    
    this.focusableElements = Array.from(document.querySelectorAll(focusableSelectors));
  }
  
  setupModalFocusTrapping() {
    const modals = document.querySelectorAll('.modal, .project-modal');
    
    modals.forEach(modal => {
      modal.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          this.trapFocus(e, modal);
        }
      });
    });
  }
  
  trapFocus(e, container) {
    const focusableElements = container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }
  
  setupFocusRestoration() {
    let lastFocusedElement = null;
    
    // Store focus before opening modals
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-modal-trigger]')) {
        lastFocusedElement = e.target;
      }
    });
    
    // Restore focus when modals close
    document.addEventListener('modal-closed', () => {
      if (lastFocusedElement) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
      }
    });
  }
  
  // ===================================
  // SCREEN READER SUPPORT
  // ===================================
  
  setupScreenReaderSupport() {
    // Setup live regions
    this.setupLiveRegions();
    
    // Add descriptive labels
    this.addDescriptiveLabels();
    
    // Setup dynamic content announcements
    this.setupDynamicAnnouncements();
  }
  
  setupLiveRegions() {
    if (!this.liveRegion) {
      this.liveRegion = document.createElement('div');
      this.liveRegion.id = 'live-region';
      this.liveRegion.className = 'live-region';
      this.liveRegion.setAttribute('aria-live', 'polite');
      this.liveRegion.setAttribute('aria-atomic', 'true');
      document.body.appendChild(this.liveRegion);
    }
  }
  
  addDescriptiveLabels() {
    // Add labels to form elements
    const inputs = document.querySelectorAll('input:not([aria-label]):not([aria-labelledby])');
    inputs.forEach(input => {
      const label = input.closest('.input-wrapper')?.querySelector('label');
      if (label && !label.getAttribute('for')) {
        const id = input.id || `input-${Math.random().toString(36).substr(2, 9)}`;
        input.id = id;
        label.setAttribute('for', id);
      }
    });
    
    // Add descriptions to interactive elements
    const buttons = document.querySelectorAll('button:not([aria-label]):not([aria-labelledby])');
    buttons.forEach(button => {
      if (!button.textContent.trim()) {
        const icon = button.querySelector('svg, i, .icon');
        if (icon) {
          button.setAttribute('aria-label', 'Button');
        }
      }
    });
  }
  
  setupDynamicAnnouncements() {
    // Announce section changes during navigation
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          const sectionName = entry.target.querySelector('h1, h2')?.textContent;
          if (sectionName) {
            this.announceToScreenReader(`Entered ${sectionName} section`);
          }
        }
      });
    }, { threshold: 0.5 });
    
    sections.forEach(section => observer.observe(section));
    
    // Announce skill progress updates
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
      const observer = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
          if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
            const skillName = bar.closest('.skill-item')?.querySelector('.skill-name')?.textContent;
            const percentage = bar.closest('.skill-item')?.querySelector('.skill-percentage')?.textContent;
            if (skillName && percentage) {
              this.announceToScreenReader(`${skillName} skill level: ${percentage}`);
            }
          }
        });
      });
      
      observer.observe(bar, { attributes: true });
    });
  }
  
  announceToScreenReader(message) {
    if (this.liveRegion) {
      this.liveRegion.textContent = message;
      
      // Clear after announcement
      setTimeout(() => {
        this.liveRegion.textContent = '';
      }, 1000);
    }
  }
  
  // ===================================
  // SKIP NAVIGATION
  // ===================================
  
  setupSkipNavigation() {
    const skipLinks = document.querySelectorAll('.skip-nav');
    
    skipLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
          // Make target focusable temporarily
          const originalTabindex = target.getAttribute('tabindex');
          target.setAttribute('tabindex', '-1');
          target.focus();
          
          // Restore original tabindex
          setTimeout(() => {
            if (originalTabindex) {
              target.setAttribute('tabindex', originalTabindex);
            } else {
              target.removeAttribute('tabindex');
            }
          }, 100);
          
          // Smooth scroll to target
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          
          // Announce navigation
          const sectionName = target.querySelector('h1, h2')?.textContent || 'section';
          this.announceToScreenReader(`Navigated to ${sectionName}`);
        }
      });
    });
  }
  
  // ===================================
  // MOBILE ACCESSIBILITY
  // ===================================
  
  setupMobileAccessibility() {
    // Enhance touch targets
    this.enhanceTouchTargets();
    
    // Setup mobile navigation accessibility
    this.setupMobileNavigation();
    
    // Setup swipe gestures for screen readers
    this.setupSwipeGestures();
  }
  
  enhanceTouchTargets() {
    const smallTargets = document.querySelectorAll('a, button');
    
    smallTargets.forEach(target => {
      const rect = target.getBoundingClientRect();
      if (rect.width < 44 || rect.height < 44) {
        target.style.minWidth = '44px';
        target.style.minHeight = '44px';
        target.style.display = 'inline-flex';
        target.style.alignItems = 'center';
        target.style.justifyContent = 'center';
      }
    });
  }
  
  setupMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        
        if (!isExpanded) {
          // Focus first menu item when opening
          const firstMenuItem = navMenu.querySelector('.nav-link');
          if (firstMenuItem) {
            setTimeout(() => firstMenuItem.focus(), 100);
          }
          
          this.announceToScreenReader('Navigation menu opened');
        } else {
          this.announceToScreenReader('Navigation menu closed');
        }
      });
    }
  }
  
  setupSwipeGestures() {
    // Add swipe navigation for mobile screen readers
    let touchStartX = 0;
    let touchStartY = 0;
    
    document.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    
    document.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      
      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;
      
      // Only handle horizontal swipes
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
          // Swipe right - previous section
          this.navigateToPreviousSection();
        } else {
          // Swipe left - next section
          this.navigateToNextSection();
        }
      }
    }, { passive: true });
  }
  
  // ===================================
  // UTILITY METHODS
  // ===================================
  
  navigateToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      
      // Update URL
      history.pushState(null, null, sectionId);
      
      // Announce navigation
      const sectionName = section.querySelector('h1, h2')?.textContent || 'section';
      this.announceToScreenReader(`Navigated to ${sectionName}`);
    }
  }
  
  navigateToNextSection() {
    const sections = ['#home', '#about', '#skills', '#projects', '#certifications', '#achievements', '#contact'];
    const currentSection = this.getCurrentSection();
    const currentIndex = sections.indexOf(currentSection);
    
    if (currentIndex < sections.length - 1) {
      this.navigateToSection(sections[currentIndex + 1]);
    }
  }
  
  navigateToPreviousSection() {
    const sections = ['#home', '#about', '#skills', '#projects', '#certifications', '#achievements', '#contact'];
    const currentSection = this.getCurrentSection();
    const currentIndex = sections.indexOf(currentSection);
    
    if (currentIndex > 0) {
      this.navigateToSection(sections[currentIndex - 1]);
    }
  }
  
  getCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = '#home';
    
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom > 100) {
        currentSection = '#' + section.id;
      }
    });
    
    return currentSection;
  }
  
  closeModals() {
    const modals = document.querySelectorAll('.modal.active, .project-modal.active');
    modals.forEach(modal => {
      modal.classList.remove('active');
      
      // Dispatch close event
      modal.dispatchEvent(new CustomEvent('modal-closed'));
    });
  }
  
  bindEvents() {
    // Listen for window resize to update focusable elements
    window.addEventListener('resize', Utils.debounce(() => {
      this.updateFocusableElements();
      this.enhanceTouchTargets();
    }, 250));
    
    // Listen for DOM changes
    const observer = new MutationObserver(() => {
      this.updateFocusableElements();
      this.makeElementsKeyboardAccessible();
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
}

// ===================================
// COLOR CONTRAST CHECKER
// ===================================

class ColorContrastChecker {
  constructor() {
    this.init();
  }
  
  init() {
    if (this.shouldCheckContrast()) {
      this.checkContrast();
    }
  }
  
  shouldCheckContrast() {
    return window.location.search.includes('debug=contrast') || 
           localStorage.getItem('check-contrast') === 'true';
  }
  
  checkContrast() {
    const elements = document.querySelectorAll('*');
    const issues = [];
    
    elements.forEach(element => {
      const styles = window.getComputedStyle(element);
      const color = styles.color;
      const backgroundColor = styles.backgroundColor;
      
      if (color && backgroundColor && backgroundColor !== 'rgba(0, 0, 0, 0)') {
        const ratio = this.calculateContrastRatio(color, backgroundColor);
        
        if (ratio < 4.5) {
          issues.push({
            element,
            ratio,
            color,
            backgroundColor
          });
        }
      }
    });
    
    if (issues.length > 0) {
      console.warn('Color contrast issues found:', issues);
    }
  }
  
  calculateContrastRatio(color1, color2) {
    // Simplified contrast ratio calculation
    // In a real implementation, you'd want a more robust color parsing library
    const rgb1 = this.parseColor(color1);
    const rgb2 = this.parseColor(color2);
    
    const l1 = this.getLuminance(rgb1);
    const l2 = this.getLuminance(rgb2);
    
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    
    return (lighter + 0.05) / (darker + 0.05);
  }
  
  parseColor(color) {
    // Simple RGB extraction - would need enhancement for all color formats
    const match = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (match) {
      return [parseInt(match[1]), parseInt(match[2]), parseInt(match[3])];
    }
    return [0, 0, 0];
  }
  
  getLuminance([r, g, b]) {
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  }
}

// ===================================
// INITIALIZATION
// ===================================

// Initialize accessibility features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new AccessibilityManager();
  new ColorContrastChecker();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AccessibilityManager,
    ColorContrastChecker
  };
}