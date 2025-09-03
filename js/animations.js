/**
 * Modern Portfolio Website - Animation System
 * GSAP-powered animations for hero section and interactive elements
 */

// ===================================
// PARTICLE SYSTEM
// ===================================

class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.particleCount = 50;
    this.mouse = { x: 0, y: 0 };
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.animationId = null;
    
    // Don't initialize if motion is reduced
    if (!this.isReduced) {
      this.init();
    } else {
      this.canvas.style.display = 'none';
    }
  }
  
  updateCount(newCount) {
    this.particleCount = newCount;
    this.createParticles();
  }
  
  init() {
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.animate();
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  createParticles() {
    this.particles = [];
    
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.5 ? '#00d4ff' : '#ff6b6b'
      });
    }
  }
  
  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    
    this.canvas.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }
  
  animate() {
    if (this.isReduced) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach((particle, index) => {
      // Update particle position
      particle.x += particle.vx;
      particle.y += particle.vy;
      
      // Mouse interaction
      const dx = this.mouse.x - particle.x;
      const dy = this.mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 100) {
        const force = (100 - distance) / 100;
        particle.vx += (dx / distance) * force * 0.01;
        particle.vy += (dy / distance) * force * 0.01;
      }
      
      // Boundary check
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
      
      // Keep particles in bounds
      particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
      particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
      
      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fillStyle = particle.color + Math.floor(particle.opacity * 255).toString(16).padStart(2, '0');
      this.ctx.fill();
      
      // Draw connections
      this.particles.forEach((otherParticle, otherIndex) => {
        if (index !== otherIndex) {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            this.ctx.beginPath();
            this.ctx.moveTo(particle.x, particle.y);
            this.ctx.lineTo(otherParticle.x, otherParticle.y);
            this.ctx.strokeStyle = `rgba(0, 212, 255, ${0.1 * (1 - distance / 100)})`;
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
          }
        }
      });
    });
    
    this.animationId = requestAnimationFrame(() => this.animate());
  }
  
  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }
}

// ===================================
// HERO SECTION ANIMATIONS
// ===================================

class HeroAnimations {
  constructor() {
    this.tl = gsap.timeline({ paused: true });
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    this.init();
  }
  
  init() {
    // Listen for motion preference changes
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionQuery.addEventListener('change', (e) => {
      this.isReduced = e.matches;
      if (e.matches) {
        this.showElementsImmediately();
      } else {
        this.createTimeline();
        this.bindEvents();
      }
    });
    
    if (this.isReduced) {
      this.showElementsImmediately();
      return;
    }
    
    this.createTimeline();
    this.initParticles();
    this.bindEvents();
  }
  
  showElementsImmediately() {
    // Show all elements immediately for users who prefer reduced motion
    gsap.set(['.title-line', '.subtitle-text', '.subtitle-divider', '.description-text'], {
      opacity: 1,
      y: 0
    });
    
    gsap.set('.cta-button', {
      opacity: 1,
      y: 0
    });
    
    gsap.set('.hero-scroll-indicator', {
      opacity: 1,
      y: 0
    });
  }
  
  createTimeline() {
    // Set initial states
    gsap.set(['.title-line', '.subtitle-text', '.subtitle-divider', '.description-text'], {
      y: '100%',
      opacity: 0
    });
    
    gsap.set('.cta-button', {
      y: 50,
      opacity: 0
    });
    
    gsap.set('.hero-scroll-indicator', {
      y: 20,
      opacity: 0
    });
    
    gsap.set('.geometric-shapes .shape', {
      scale: 0,
      rotation: -180,
      opacity: 0
    });
    
    // Create the main timeline
    this.tl
      // Animate geometric shapes first
      .to('.geometric-shapes .shape', {
        scale: 1,
        rotation: 0,
        opacity: 0.3,
        duration: 1.2,
        ease: 'back.out(1.7)',
        stagger: 0.2
      })
      
      // Animate title lines
      .to('.title-line', {
        y: '0%',
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1
      }, '-=0.8')
      
      // Animate subtitle elements
      .to(['.subtitle-text', '.subtitle-divider'], {
        y: '0%',
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.05
      }, '-=0.4')
      
      // Animate description
      .to('.description-text', {
        y: '0%',
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.3')
      
      // Animate CTA buttons
      .to('.cta-button', {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'back.out(1.7)',
        stagger: 0.1
      }, '-=0.2')
      
      // Animate scroll indicator
      .to('.hero-scroll-indicator', {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.3');
  }
  
  initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
      this.particleSystem = new ParticleSystem(canvas);
    }
  }
  
  bindEvents() {
    // Start animation when page loads
    window.addEventListener('load', () => {
      setTimeout(() => {
        this.tl.play();
      }, 300);
    });
    
    // Add hover animations for CTA buttons
    this.addButtonHoverAnimations();
  }
  
  addButtonHoverAnimations() {
    const buttons = document.querySelectorAll('.cta-button');
    
    buttons.forEach(button => {
      const icon = button.querySelector('.button-icon');
      
      button.addEventListener('mouseenter', () => {
        if (!this.isReduced) {
          gsap.to(button, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
          });
          
          gsap.to(icon, {
            x: 4,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      });
      
      button.addEventListener('mouseleave', () => {
        if (!this.isReduced) {
          gsap.to(button, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
          });
          
          gsap.to(icon, {
            x: 0,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      });
      
      // Add click animation
      button.addEventListener('click', (e) => {
        if (!this.isReduced) {
          gsap.to(button, {
            scale: 0.95,
            duration: 0.1,
            ease: 'power2.out',
            yoyo: true,
            repeat: 1
          });
        }
      });
    });
  }
  
  // Method to replay animations (useful for testing)
  replay() {
    this.tl.restart();
  }
}

// ===================================
// SCROLL INDICATOR ANIMATION
// ===================================

class ScrollIndicatorAnimation {
  constructor() {
    this.indicator = document.querySelector('.hero-scroll-indicator');
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (this.indicator && !this.isReduced) {
      this.init();
    }
  }
  
  init() {
    // Add pulsing animation to scroll indicator
    gsap.to(this.indicator, {
      scale: 1.1,
      duration: 1.5,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });
    
    // Hide scroll indicator when user scrolls
    window.addEventListener('scroll', this.handleScroll.bind(this));
  }
  
  handleScroll() {
    const scrollY = window.scrollY;
    const opacity = Math.max(0, 1 - scrollY / 300);
    
    gsap.to(this.indicator, {
      opacity: opacity,
      duration: 0.3,
      ease: 'power2.out'
    });
  }
}

// ===================================
// ABOUT SECTION ANIMATIONS
// ===================================

class AboutSectionAnimations {
  constructor() {
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.typewriterElement = document.getElementById('career-objective-text');
    this.originalText = '';
    
    this.init();
  }
  
  init() {
    if (this.isReduced) {
      this.disableAnimations();
      return;
    }
    
    this.initTypewriterEffect();
    this.initProfileImageAnimations();
    this.initCardAnimations();
  }
  
  disableAnimations() {
    // Remove typewriter animation for reduced motion
    if (this.typewriterElement) {
      this.typewriterElement.style.animation = 'none';
      this.typewriterElement.style.borderRight = 'none';
      this.typewriterElement.style.whiteSpace = 'normal';
    }
  }
  
  initTypewriterEffect() {
    if (!this.typewriterElement) return;
    
    this.originalText = this.typewriterElement.textContent;
    this.typewriterElement.textContent = '';
    
    // Start typewriter effect when element comes into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add a small delay to ensure smooth animation
          setTimeout(() => {
            this.startTypewriter();
          }, 300);
          observer.unobserve(entry.target);
        }
      });
    }, { 
      threshold: 0.5,
      rootMargin: '0px 0px -50px 0px'
    });
    
    observer.observe(this.typewriterElement);
  }
  
  startTypewriter() {
    if (!this.typewriterElement || this.isReduced) return;
    
    let i = 0;
    const speed = 50; // Typing speed in milliseconds
    
    const typeWriter = () => {
      if (i < this.originalText.length) {
        this.typewriterElement.textContent += this.originalText.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      } else {
        // Mark typing as complete and remove cursor
        setTimeout(() => {
          this.typewriterElement.classList.add('typing-complete');
          this.typewriterElement.style.borderRight = 'none';
          this.typewriterElement.style.whiteSpace = 'normal';
        }, 1000);
      }
    };
    
    typeWriter();
  }
  
  initProfileImageAnimations() {
    const profileImage = document.querySelector('.about-image');
    if (!profileImage) return;
    
    // Add floating animation
    gsap.to(profileImage, {
      y: -10,
      duration: 3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });
    
    // Add rotation to border animation on hover
    profileImage.addEventListener('mouseenter', () => {
      if (!this.isReduced) {
        gsap.to('.image-border-animation', {
          scale: 1.1,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
    
    profileImage.addEventListener('mouseleave', () => {
      if (!this.isReduced) {
        gsap.to('.image-border-animation', {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
  }
  
  initCardAnimations() {
    // Education card animation
    const educationCard = document.querySelector('.education-card');
    if (educationCard) {
      this.addCardHoverAnimation(educationCard);
    }
    
    // Personal details items animation
    const detailItems = document.querySelectorAll('.detail-item');
    detailItems.forEach((item, index) => {
      this.addStaggeredHoverAnimation(item, index * 0.1);
    });
    
    // Hobby items animation
    const hobbyItems = document.querySelectorAll('.hobby-item');
    hobbyItems.forEach((item, index) => {
      this.addHobbyHoverAnimation(item, index * 0.05);
    });
    
    // Language tags animation
    const languageTags = document.querySelectorAll('.language-tag');
    languageTags.forEach((tag, index) => {
      this.addLanguageTagAnimation(tag, index * 0.1);
    });
  }
  
  addCardHoverAnimation(card) {
    if (this.isReduced) return;
    
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  }
  
  addStaggeredHoverAnimation(item, delay) {
    if (this.isReduced) return;
    
    // Animate in when visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.fromTo(item, 
            { x: -20, opacity: 0 },
            { 
              x: 0, 
              opacity: 1, 
              duration: 0.6, 
              delay: delay,
              ease: 'power2.out' 
            }
          );
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    observer.observe(item);
  }
  
  addHobbyHoverAnimation(item, delay) {
    if (this.isReduced) return;
    
    // Animate in when visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.fromTo(item, 
            { y: 20, opacity: 0 },
            { 
              y: 0, 
              opacity: 1, 
              duration: 0.5, 
              delay: delay,
              ease: 'back.out(1.7)' 
            }
          );
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    observer.observe(item);
    
    // Add hover effect
    const icon = item.querySelector('.hobby-icon');
    item.addEventListener('mouseenter', () => {
      gsap.to(icon, {
        rotation: 360,
        scale: 1.2,
        duration: 0.5,
        ease: 'back.out(1.7)'
      });
    });
    
    item.addEventListener('mouseleave', () => {
      gsap.to(icon, {
        rotation: 0,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  }
  
  addLanguageTagAnimation(tag, delay) {
    if (this.isReduced) return;
    
    // Animate in when visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.fromTo(tag, 
            { scale: 0, rotation: -180 },
            { 
              scale: 1, 
              rotation: 0,
              duration: 0.6, 
              delay: delay,
              ease: 'back.out(1.7)' 
            }
          );
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    observer.observe(tag);
  }
}

// ===================================
// SKILLS SECTION ANIMATIONS
// ===================================

class SkillsAnimations {
  constructor() {
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.skillsSection = document.querySelector('.skills-section');
    this.skillCategories = document.querySelectorAll('.skill-category');
    this.skillItems = document.querySelectorAll('.skill-item');
    this.skillBars = document.querySelectorAll('.skill-progress');
    this.categoryIcons = document.querySelectorAll('.category-icon');
    
    this.animationTriggered = false;
    
    this.init();
  }
  
  init() {
    if (!this.skillsSection) return;
    
    if (this.isReduced) {
      this.showSkillsImmediately();
      return;
    }
    
    this.setupIntersectionObserver();
    this.initHoverAnimations();
    this.initCategoryAnimations();
  }
  
  showSkillsImmediately() {
    // Show all skills immediately for users who prefer reduced motion
    this.skillBars.forEach(bar => {
      const width = bar.getAttribute('data-width');
      bar.style.width = width + '%';
    });
    
    this.skillItems.forEach(item => {
      item.classList.add('animate-in');
    });
  }
  
  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animationTriggered) {
          this.animationTriggered = true;
          this.animateSkillsSection();
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px'
    });
    
    observer.observe(this.skillsSection);
  }
  
  animateSkillsSection() {
    // Animate skill categories with stagger
    gsap.fromTo(this.skillCategories, 
      {
        y: 50,
        opacity: 0,
        scale: 0.9
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'back.out(1.7)',
        stagger: 0.2,
        onComplete: () => {
          this.animateSkillBars();
        }
      }
    );
    
    // Animate category icons with rotation
    gsap.fromTo(this.categoryIcons,
      {
        rotation: -180,
        scale: 0
      },
      {
        rotation: 0,
        scale: 1,
        duration: 1,
        ease: 'back.out(1.7)',
        stagger: 0.1,
        delay: 0.3
      }
    );
  }
  
  animateSkillBars() {
    // Animate skill items first
    this.skillItems.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('animate-in');
        
        // Then animate the progress bar
        const progressBar = item.querySelector('.skill-progress');
        if (progressBar) {
          const targetWidth = progressBar.getAttribute('data-width');
          
          gsap.to(progressBar, {
            width: targetWidth + '%',
            duration: 1.5,
            ease: 'power2.out',
            delay: 0.2
          });
        }
      }, index * 100);
    });
  }
  
  initHoverAnimations() {
    // Skill category hover animations
    this.skillCategories.forEach(category => {
      this.addCategoryHoverAnimation(category);
    });
    
    // Individual skill item hover animations
    this.skillItems.forEach(item => {
      this.addSkillItemHoverAnimation(item);
    });
  }
  
  addCategoryHoverAnimation(category) {
    if (this.isReduced) return;
    
    const icon = category.querySelector('.category-icon');
    const skillItems = category.querySelectorAll('.skill-item');
    
    category.addEventListener('mouseenter', () => {
      // Category card animation
      gsap.to(category, {
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Icon animation
      gsap.to(icon, {
        scale: 1.1,
        rotation: 5,
        duration: 0.3,
        ease: 'back.out(1.7)'
      });
      
      // Skill items subtle animation
      gsap.to(skillItems, {
        x: 4,
        duration: 0.3,
        ease: 'power2.out',
        stagger: 0.05
      });
    });
    
    category.addEventListener('mouseleave', () => {
      // Reset category card
      gsap.to(category, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Reset icon
      gsap.to(icon, {
        scale: 1,
        rotation: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Reset skill items
      gsap.to(skillItems, {
        x: 0,
        duration: 0.3,
        ease: 'power2.out',
        stagger: 0.02
      });
    });
  }
  
  addSkillItemHoverAnimation(item) {
    if (this.isReduced) return;
    
    const progressBar = item.querySelector('.skill-progress');
    const percentage = item.querySelector('.skill-percentage');
    const skillName = item.querySelector('.skill-name');
    
    item.addEventListener('mouseenter', () => {
      // Item scale and glow effect
      gsap.to(item, {
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Progress bar glow enhancement
      if (progressBar) {
        gsap.to(progressBar, {
          boxShadow: '0 0 20px rgba(0, 212, 255, 0.6)',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
      
      // Percentage badge animation
      if (percentage) {
        gsap.to(percentage, {
          scale: 1.1,
          duration: 0.3,
          ease: 'back.out(1.7)'
        });
      }
      
      // Skill name color animation
      if (skillName) {
        gsap.to(skillName, {
          color: '#00d4ff',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
      
      // Add a subtle pulse to the progress bar
      if (progressBar) {
        gsap.to(progressBar, {
          scaleY: 1.2,
          duration: 0.2,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1
        });
      }
    });
    
    item.addEventListener('mouseleave', () => {
      // Reset item scale
      gsap.to(item, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Reset progress bar glow
      if (progressBar) {
        gsap.to(progressBar, {
          boxShadow: '0 0 15px rgba(0, 212, 255, 0.5)',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
      
      // Reset percentage badge
      if (percentage) {
        gsap.to(percentage, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
      
      // Reset skill name color
      if (skillName) {
        gsap.to(skillName, {
          color: '#ffffff',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
    
    // Add click animation for mobile/touch devices
    item.addEventListener('click', () => {
      if (!this.isReduced) {
        gsap.to(item, {
          scale: 0.98,
          duration: 0.1,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1
        });
        
        // Create a ripple effect
        this.createRippleEffect(item);
      }
    });
  }
  
  createRippleEffect(element) {
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(0, 212, 255, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.marginLeft = '-10px';
    ripple.style.marginTop = '-10px';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '10';
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.parentNode.removeChild(ripple);
      }
    }, 600);
  }
  
  initCategoryAnimations() {
    // Add continuous subtle animations to category icons
    this.categoryIcons.forEach((icon, index) => {
      if (!this.isReduced) {
        // Staggered floating animation
        gsap.to(icon, {
          y: -5,
          duration: 2 + (index * 0.2),
          ease: 'power2.inOut',
          yoyo: true,
          repeat: -1,
          delay: index * 0.3
        });
        
        // Subtle rotation animation
        gsap.to(icon, {
          rotation: 2,
          duration: 3 + (index * 0.1),
          ease: 'power2.inOut',
          yoyo: true,
          repeat: -1,
          delay: index * 0.2
        });
      }
    });
  }
  
  // Method to manually trigger skill bar animations (useful for testing)
  triggerSkillBars() {
    this.animateSkillBars();
  }
  
  // Method to reset all animations
  resetAnimations() {
    this.animationTriggered = false;
    
    // Reset skill bars
    this.skillBars.forEach(bar => {
      gsap.set(bar, { width: '0%' });
    });
    
    // Reset skill items
    this.skillItems.forEach(item => {
      item.classList.remove('animate-in');
      gsap.set(item, { opacity: 1, y: 0 });
    });
    
    // Reset categories
    gsap.set(this.skillCategories, { opacity: 1, y: 0, scale: 1 });
    gsap.set(this.categoryIcons, { rotation: 0, scale: 1 });
  }
}

// Add CSS for ripple animation
const rippleCSS = `
@keyframes ripple {
  to {
    transform: scale(4);
    opacity: 0;
  }
}
`;

// Inject ripple CSS
const style = document.createElement('style');
style.textContent = rippleCSS;
document.head.appendChild(style);

// ===================================
// INITIALIZATION
// ===================================

// ===================================
// PARALLAX SCROLLING EFFECTS
// ===================================

class ParallaxScrolling {
  constructor() {
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.parallaxElements = [];
    this.ticking = false;
    
    if (!this.isReduced) {
      this.init();
    }
  }
  
  init() {
    this.setupParallaxElements();
    this.bindEvents();
  }
  
  setupParallaxElements() {
    // Hero background elements
    this.parallaxElements.push({
      element: document.querySelector('.geometric-shapes'),
      speed: 0.5,
      direction: 'up'
    });
    
    // Section backgrounds
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
      const bgElement = section.querySelector('.section-bg, .hero-background');
      if (bgElement) {
        this.parallaxElements.push({
          element: bgElement,
          speed: 0.3 + (index * 0.1),
          direction: index % 2 === 0 ? 'up' : 'down'
        });
      }
    });
    
    // Floating elements
    const floatingElements = document.querySelectorAll('.floating-element, .shape');
    floatingElements.forEach((element, index) => {
      this.parallaxElements.push({
        element: element,
        speed: 0.2 + (index * 0.05),
        direction: 'up',
        rotation: true
      });
    });
  }
  
  bindEvents() {
    window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
  }
  
  handleScroll() {
    if (!this.ticking) {
      requestAnimationFrame(this.updateParallax.bind(this));
      this.ticking = true;
    }
  }
  
  updateParallax() {
    const scrollY = window.pageYOffset;
    const windowHeight = window.innerHeight;
    
    this.parallaxElements.forEach(({ element, speed, direction, rotation }) => {
      if (!element) return;
      
      const elementTop = element.offsetTop;
      const elementHeight = element.offsetHeight;
      
      // Check if element is in viewport
      if (elementTop < scrollY + windowHeight && elementTop + elementHeight > scrollY) {
        const yPos = scrollY * speed;
        const transform = direction === 'up' ? -yPos : yPos;
        
        let transformString = `translate3d(0, ${transform}px, 0)`;
        
        if (rotation) {
          const rotateValue = scrollY * speed * 0.1;
          transformString += ` rotate(${rotateValue}deg)`;
        }
        
        element.style.transform = transformString;
        element.style.willChange = 'transform';
      }
    });
    
    this.ticking = false;
  }
}

// ===================================
// PERFORMANCE OPTIMIZATION SYSTEM
// ===================================

class PerformanceOptimizer {
  constructor() {
    this.animatedElements = new Set();
    this.intersectionObserver = null;
    this.resizeObserver = null;
    
    this.init();
  }
  
  init() {
    this.setupIntersectionObserver();
    this.setupResizeObserver();
    this.optimizeAnimations();
    this.setupWillChangeManagement();
  }
  
  setupIntersectionObserver() {
    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const element = entry.target;
        
        if (entry.isIntersecting) {
          // Element is visible, enable animations
          element.classList.add('in-viewport');
          this.enableAnimations(element);
        } else {
          // Element is not visible, disable animations
          element.classList.remove('in-viewport');
          this.disableAnimations(element);
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.1
    });
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('[data-aos], .animate, .will-animate');
    animatedElements.forEach(element => {
      this.intersectionObserver.observe(element);
    });
  }
  
  setupResizeObserver() {
    if ('ResizeObserver' in window) {
      this.resizeObserver = new ResizeObserver(entries => {
        // Debounce resize handling
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
          this.handleResize();
        }, 100);
      });
      
      this.resizeObserver.observe(document.body);
    }
  }
  
  enableAnimations(element) {
    element.style.willChange = 'transform, opacity';
    this.animatedElements.add(element);
  }
  
  disableAnimations(element) {
    element.style.willChange = 'auto';
    this.animatedElements.delete(element);
  }
  
  optimizeAnimations() {
    // Use GPU acceleration for transform and opacity
    const style = document.createElement('style');
    style.textContent = `
      .gpu-accelerated,
      [data-aos],
      .animate,
      .will-animate {
        transform: translateZ(0);
        backface-visibility: hidden;
        perspective: 1000px;
      }
      
      .animate-transform {
        will-change: transform;
      }
      
      .animate-opacity {
        will-change: opacity;
      }
      
      .animate-complete {
        will-change: auto;
      }
    `;
    document.head.appendChild(style);
  }
  
  setupWillChangeManagement() {
    // Automatically manage will-change property
    document.addEventListener('animationstart', (e) => {
      e.target.style.willChange = 'transform, opacity';
    });
    
    document.addEventListener('animationend', (e) => {
      e.target.style.willChange = 'auto';
      e.target.classList.add('animate-complete');
    });
    
    document.addEventListener('transitionstart', (e) => {
      e.target.style.willChange = 'transform, opacity';
    });
    
    document.addEventListener('transitionend', (e) => {
      e.target.style.willChange = 'auto';
    });
  }
  
  handleResize() {
    // Recalculate animations on resize
    this.animatedElements.forEach(element => {
      if (element.classList.contains('in-viewport')) {
        // Trigger recalculation
        element.style.transform = '';
        element.offsetHeight; // Force reflow
      }
    });
  }
  
  cleanup() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
  }
}

// ===================================
// SCROLL-TRIGGERED ANIMATIONS SYSTEM
// ===================================

class ScrollTriggeredAnimations {
  constructor() {
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.scrollTriggers = [];
    
    if (!this.isReduced && typeof gsap !== 'undefined') {
      this.init();
    }
  }
  
  init() {
    this.setupScrollTriggers();
    this.setupSectionAnimations();
  }
  
  setupScrollTriggers() {
    // Register ScrollTrigger plugin if available
    if (gsap.registerPlugin && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }
    
    // Setup scroll-triggered animations for all sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
      this.createSectionScrollTrigger(section, index);
    });
  }
  
  createSectionScrollTrigger(section, index) {
    const sectionTitle = section.querySelector('.section-title');
    const sectionSubtitle = section.querySelector('.section-subtitle');
    const sectionContent = section.querySelectorAll('.animate-on-scroll, [data-aos]');
    
    // Animate section title
    if (sectionTitle) {
      gsap.fromTo(sectionTitle, 
        {
          y: 50,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionTitle,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }
    
    // Animate section subtitle
    if (sectionSubtitle) {
      gsap.fromTo(sectionSubtitle,
        {
          y: 30,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionSubtitle,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }
    
    // Animate content elements with stagger
    if (sectionContent.length > 0) {
      gsap.fromTo(sectionContent,
        {
          y: 40,
          opacity: 0,
          scale: 0.95
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.7)',
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }
  }
  
  setupSectionAnimations() {
    // Custom animations for specific sections
    this.setupHeroScrollAnimation();
    this.setupSkillsScrollAnimation();
    this.setupProjectsScrollAnimation();
  }
  
  setupHeroScrollAnimation() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;
    
    gsap.to('.hero-content', {
      y: -100,
      opacity: 0.5,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
    
    gsap.to('.geometric-shapes .shape', {
      rotation: 360,
      scale: 0.5,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 2
      }
    });
  }
  
  setupSkillsScrollAnimation() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
      const targetWidth = bar.getAttribute('data-width');
      
      gsap.fromTo(bar,
        { width: '0%' },
        {
          width: targetWidth + '%',
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }
  
  setupProjectsScrollAnimation() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
      gsap.fromTo(card,
        {
          y: 60,
          opacity: 0,
          rotationY: -15,
          scale: 0.9
        },
        {
          y: 0,
          opacity: 1,
          rotationY: 0,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
          delay: index * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Check if GSAP is loaded
  if (typeof gsap === 'undefined') {
    console.warn('GSAP library not loaded. Animations will be disabled.');
    return;
  }
  
  // Configure AOS with enhanced settings
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100,
      delay: 0,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      startEvent: 'DOMContentLoaded',
      initClassName: 'aos-init',
      animatedClassName: 'aos-animate',
      useClassNames: false,
      disableMutationObserver: false,
      debounceDelay: 50,
      throttleDelay: 99
    });
    
    // Refresh AOS on dynamic content changes
    window.addEventListener('load', () => {
      AOS.refresh();
    });
  }
  
  // Initialize performance optimizer
  const performanceOptimizer = new PerformanceOptimizer();
  
  // Initialize parallax scrolling
  const parallaxScrolling = new ParallaxScrolling();
  
  // Initialize scroll-triggered animations
  const scrollTriggeredAnimations = new ScrollTriggeredAnimations();
  
  // Initialize existing animations
  const heroAnimations = new HeroAnimations();
  const scrollIndicatorAnimation = new ScrollIndicatorAnimation();
  const aboutAnimations = new AboutSectionAnimations();
  const skillsAnimations = new SkillsAnimations();
  
  // Make animations available globally for debugging
  window.heroAnimations = heroAnimations;
  window.aboutAnimations = aboutAnimations;
  window.skillsAnimations = skillsAnimations;
  window.parallaxScrolling = parallaxScrolling;
  window.scrollTriggeredAnimations = scrollTriggeredAnimations;
  window.performanceOptimizer = performanceOptimizer;
  
  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    performanceOptimizer.cleanup();
  });
});

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Function to check if animations should be reduced
function shouldReduceMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Function to safely animate elements with motion preference check
function safeAnimate(target, vars, timeline = null) {
  if (shouldReduceMotion()) {
    // Set final state immediately
    gsap.set(target, {
      opacity: vars.opacity || 1,
      x: 0,
      y: 0,
      scale: vars.scale || 1,
      rotation: 0
    });
  } else {
    if (timeline) {
      timeline.to(target, vars);
    } else {
      gsap.to(target, vars);
    }
  }
}

// Export for use in other modules
window.AnimationUtils = {
  shouldReduceMotion,
  safeAnimate
};// =
==================================
// PROJECTS SECTION ANIMATIONS
// ===================================

class ProjectsAnimations {
  constructor() {
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.projectsSection = document.querySelector('.projects-section');
    this.animationTriggered = false;
    
    this.init();
  }
  
  init() {
    if (!this.projectsSection) return;
    
    if (this.isReduced) {
      this.showProjectsImmediately();
      return;
    }
    
    this.setupIntersectionObserver();
  }
  
  showProjectsImmediately() {
    // Show all projects immediately for users who prefer reduced motion
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
      card.classList.add('animate-in');
    });
  }
  
  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animationTriggered) {
          this.animationTriggered = true;
          this.animateProjectsSection();
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    });
    
    observer.observe(this.projectsSection);
  }
  
  animateProjectsSection() {
    // Animate section title and subtitle first
    const sectionTitle = this.projectsSection.querySelector('.section-title');
    const sectionSubtitle = this.projectsSection.querySelector('.section-subtitle');
    
    if (sectionTitle) {
      gsap.fromTo(sectionTitle,
        {
          y: 50,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out'
        }
      );
    }
    
    if (sectionSubtitle) {
      gsap.fromTo(sectionSubtitle,
        {
          y: 30,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          delay: 0.2
        }
      );
    }
    
    // Wait for projects to be rendered, then animate them
    setTimeout(() => {
      this.animateProjectCards();
    }, 500);
  }
  
  animateProjectCards() {
    // Re-query project cards in case they were dynamically added
    const currentProjectCards = document.querySelectorAll('.project-card');
    
    currentProjectCards.forEach((card, index) => {
      // Set initial state
      gsap.set(card, {
        y: 80,
        opacity: 0,
        scale: 0.8,
        rotationY: -15
      });
      
      // Animate in with stagger
      gsap.to(card, {
        y: 0,
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 1,
        ease: 'back.out(1.7)',
        delay: index * 0.2,
        onComplete: () => {
          card.classList.add('animate-in');
        }
      });
      
      // Animate card content
      const cardContent = card.querySelectorAll('.project-content > *');
      gsap.fromTo(cardContent,
        {
          y: 20,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.1,
          delay: (index * 0.2) + 0.3
        }
      );
      
      // Animate tech tags
      const techTags = card.querySelectorAll('.tech-tag');
      gsap.fromTo(techTags,
        {
          scale: 0,
          rotation: -180
        },
        {
          scale: 1,
          rotation: 0,
          duration: 0.5,
          ease: 'back.out(1.7)',
          stagger: 0.05,
          delay: (index * 0.2) + 0.5
        }
      );
    });
  }
  
  // Method to animate new project cards (for dynamic content)
  animateNewCard(card, index = 0) {
    if (this.isReduced) {
      card.classList.add('animate-in');
      return;
    }
    
    gsap.fromTo(card,
      {
        scale: 0,
        opacity: 0,
        rotationY: 90
      },
      {
        scale: 1,
        opacity: 1,
        rotationY: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        delay: index * 0.1,
        onComplete: () => {
          card.classList.add('animate-in');
        }
      }
    );
  }
  
  // Method to reset animations
  resetAnimations() {
    this.animationTriggered = false;
    
    // Reset project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
      card.classList.remove('animate-in');
      gsap.set(card, { opacity: 1, y: 0, scale: 1, rotationY: 0 });
    });
  }
}

// Add projects animations to the main initialization
document.addEventListener('DOMContentLoaded', () => {
  // Wait for projects to be rendered
  setTimeout(() => {
    const projectsAnimations = new ProjectsAnimations();
    
    // Make available globally for debugging
    window.projectsAnimations = projectsAnimations;
  }, 200);
});
// =
==================================
// RESPONSIVE ANIMATION ADJUSTMENTS
// ===================================

// Listen for breakpoint changes to adjust animations
window.addEventListener('breakpointChange', (event) => {
  const { newBreakpoint } = event.detail;
  
  // Adjust particle count based on device capability
  if (window.particleSystem) {
    let particleCount;
    switch (newBreakpoint) {
      case 'mobile':
        particleCount = 20;
        break;
      case 'sm':
        particleCount = 30;
        break;
      case 'md':
        particleCount = 40;
        break;
      case 'lg':
        particleCount = 60;
        break;
      default:
        particleCount = 80;
    }
    
    window.particleSystem.updateCount(particleCount);
  }
  
  // Adjust animation durations for mobile
  if (newBreakpoint === 'mobile') {
    gsap.globalTimeline.timeScale(1.5); // Speed up animations on mobile
  } else {
    gsap.globalTimeline.timeScale(1); // Normal speed for larger screens
  }
});

// Performance-based animation adjustments
class ResponsiveAnimationManager {
  constructor() {
    this.performanceLevel = this.detectPerformanceLevel();
    this.init();
  }
  
  init() {
    this.adjustAnimationsForPerformance();
    this.monitorPerformance();
  }
  
  detectPerformanceLevel() {
    const cores = navigator.hardwareConcurrency || 2;
    const memory = navigator.deviceMemory || 2;
    
    if (cores >= 4 && memory >= 4) return 'high';
    if (cores >= 2 && memory >= 2) return 'medium';
    return 'low';
  }
  
  adjustAnimationsForPerformance() {
    switch (this.performanceLevel) {
      case 'low':
        this.applyLowPerformanceSettings();
        break;
      case 'medium':
        this.applyMediumPerformanceSettings();
        break;
      case 'high':
        this.applyHighPerformanceSettings();
        break;
    }
  }
  
  applyLowPerformanceSettings() {
    // Disable heavy animations
    gsap.set('.particle-canvas', { display: 'none' });
    gsap.set('.geometric-shapes', { display: 'none' });
    
    // Simplify remaining animations
    gsap.globalTimeline.timeScale(2);
    
    // Disable will-change properties
    document.querySelectorAll('*').forEach(el => {
      el.style.willChange = 'auto';
    });
  }
  
  applyMediumPerformanceSettings() {
    // Reduce particle count
    if (window.particleSystem) {
      window.particleSystem.updateCount(30);
    }
    
    // Slightly faster animations
    gsap.globalTimeline.timeScale(1.2);
  }
  
  applyHighPerformanceSettings() {
    // Full animations enabled
    gsap.globalTimeline.timeScale(1);
  }
  
  monitorPerformance() {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const checkFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        
        if (fps < 30 && this.performanceLevel !== 'low') {
          this.performanceLevel = 'low';
          this.applyLowPerformanceSettings();
        }
        
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(checkFPS);
    };
    
    requestAnimationFrame(checkFPS);
  }
}

// Initialize responsive animation manager
document.addEventListener('DOMContentLoaded', () => {
  window.responsiveAnimationManager = new ResponsiveAnimationManager();
});

// Touch-specific animation adjustments
if ('ontouchstart' in window) {
  // Reduce animation complexity on touch devices
  gsap.defaults({
    duration: 0.3,
    ease: "power2.out"
  });
  
  // Disable hover animations on touch devices
  const style = document.createElement('style');
  style.textContent = `
    @media (hover: none) and (pointer: coarse) {
      .project-card:hover,
      .skill-category:hover,
      .contact-card:hover {
        transform: none !important;
      }
    }
  `;
  document.head.appendChild(style);
}