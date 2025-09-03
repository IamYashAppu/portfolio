/**
 * Projects Section - Dynamic Content and Interactions
 * Handles project data rendering, modal functionality, and GSAP animations
 */

// ===================================
// PROJECT DATA STRUCTURE
// ===================================

const projectsData = [
  {
    id: 1,
    title: "Anonymous Problem-Sharing Web App",
    description: "A Quora-like platform designed for secure anonymous problem sharing with user authentication and encrypted data handling.",
    detailedDescription: "This comprehensive web application provides a secure platform for users to share problems anonymously while maintaining data integrity and user privacy. Built with modern web technologies, it features robust authentication systems and encrypted data storage to ensure user confidentiality.",
    image: "assets/images/project1.jpg",
    status: "Completed",
    technologies: ["Python", "Flask", "Firebase"],
    features: [
      "User authentication system with secure login/logout functionality",
      "End-to-end encrypted data storage for maximum privacy",
      "Anonymous posting functionality with identity protection",
      "Real-time problem sharing and discussion threads",
      "Advanced search and filtering capabilities",
      "Responsive design for all device types"
    ],
    technicalDetails: {
      "Backend": "Python Flask framework with RESTful API design",
      "Database": "Firebase Firestore for real-time data synchronization",
      "Authentication": "Firebase Auth with custom security rules",
      "Security": "End-to-end encryption using industry-standard protocols",
      "Frontend": "Responsive HTML5, CSS3, and vanilla JavaScript",
      "Deployment": "Cloud-based deployment with automatic scaling"
    },
    links: [
      {
        type: "demo",
        url: "#",
        label: "Live Demo",
        icon: "🚀"
      },
      {
        type: "github",
        url: "#",
        label: "View Code",
        icon: "📂"
      }
    ]
  },
  {
    id: 2,
    title: "Student-Friendly App",
    description: "A comprehensive mobile application for study material sharing and marketplace functionality, built with React Native.",
    detailedDescription: "An innovative mobile platform that revolutionizes how students share study materials and engage in peer-to-peer commerce. The app combines educational resource sharing with marketplace functionality, creating a comprehensive ecosystem for student needs.",
    image: "assets/images/project2.jpg",
    status: "In Development",
    technologies: ["React Native", "Expo", "Firebase", "Cloudinary"],
    features: [
      "Study material sharing platform with categorized content",
      "In-app marketplace for buying and selling student resources",
      "Peer-to-peer communication system with real-time messaging",
      "Advanced search and filtering for materials and products",
      "User rating and review system for quality assurance",
      "Push notifications for important updates and messages",
      "Offline access to downloaded study materials"
    ],
    technicalDetails: {
      "Mobile Framework": "React Native with Expo for cross-platform development",
      "Backend": "Firebase suite including Firestore, Auth, and Cloud Functions",
      "Media Storage": "Cloudinary for optimized image and document storage",
      "Real-time Features": "Firebase Realtime Database for instant messaging",
      "Payment Integration": "Secure payment gateway integration",
      "Push Notifications": "Expo Notifications for user engagement",
      "State Management": "Redux for predictable state management"
    },
    links: [
      {
        type: "demo",
        url: "#",
        label: "App Preview",
        icon: "📱"
      },
      {
        type: "github",
        url: "#",
        label: "Source Code",
        icon: "💻"
      }
    ]
  }
];

// ===================================
// PROJECTS SECTION CLASS
// ===================================

class ProjectsSection {
  constructor() {
    this.container = document.getElementById('projects-container');
    this.modal = document.getElementById('project-modal');
    this.modalOverlay = this.modal?.querySelector('.modal-overlay');
    this.modalClose = this.modal?.querySelector('.modal-close');
    this.isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    this.currentProject = null;
    this.projectCards = [];
    
    this.init();
  }
  
  init() {
    if (!this.container) {
      console.warn('Projects container not found');
      return;
    }
    
    try {
      this.renderProjects();
      this.bindEvents();
      this.initAnimations();
      console.log('Projects section initialized successfully');
    } catch (error) {
      console.error('Error initializing projects section:', error);
    }
  }
  
  renderProjects() {
    this.container.innerHTML = '';
    
    projectsData.forEach((project, index) => {
      const projectCard = this.createProjectCard(project, index);
      this.container.appendChild(projectCard);
      this.projectCards.push(projectCard);
    });
  }
  
  createProjectCard(project, index) {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('data-project-id', project.id);
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (index * 200).toString());
    
    const techTags = project.technologies.map(tech => 
      `<span class="tech-tag" data-tech="${tech}">${tech}</span>`
    ).join('');
    
    const featuresList = project.features.slice(0, 3).map(feature => 
      `<li>${feature}</li>`
    ).join('');
    
    const links = project.links.map(link => 
      `<a href="${link.url}" class="project-link ${link.type === 'github' ? 'secondary' : ''}" target="_blank" rel="noopener noreferrer">
        <span class="project-link-icon">${link.icon}</span>
        <span class="project-link-text">${link.label}</span>
      </a>`
    ).join('');
    
    card.innerHTML = `
      <div class="project-image">
        <img src="${project.image}" alt="${project.title} Screenshot" loading="lazy">
        <div class="project-image-overlay">
          <span class="project-status">${project.status}</span>
        </div>
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-technologies">
          ${techTags}
        </div>
        <div class="project-features">
          <h4>Key Features:</h4>
          <ul>
            ${featuresList}
          </ul>
        </div>
        <div class="project-links">
          ${links}
          <button class="project-link view-details" data-project-id="${project.id}">
            <span class="project-link-icon">👁️</span>
            <span class="project-link-text">View Details</span>
          </button>
        </div>
      </div>
    `;
    
    return card;
  }
  
  bindEvents() {
    // Project card click events
    this.container.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      const viewDetailsBtn = e.target.closest('.view-details');
      const projectLink = e.target.closest('.project-link:not(.view-details)');
      
      if (viewDetailsBtn) {
        e.preventDefault();
        const projectId = parseInt(viewDetailsBtn.getAttribute('data-project-id'));
        this.openModal(projectId);
      } else if (card && !projectLink) {
        const projectId = parseInt(card.getAttribute('data-project-id'));
        this.openModal(projectId);
      }
    });
    
    // Modal events
    if (this.modal) {
      this.modalClose?.addEventListener('click', () => this.closeModal());
      this.modalOverlay?.addEventListener('click', () => this.closeModal());
      
      // Keyboard events
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.modal.classList.contains('active')) {
          this.closeModal();
        }
      });
    }
  }
  
  openModal(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project || !this.modal) return;
    
    this.currentProject = project;
    this.populateModal(project);
    
    // Show modal
    this.modal.classList.add('active');
    this.modal.setAttribute('aria-hidden', 'false');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Focus management
    const modalTitle = this.modal.querySelector('#modal-title');
    if (modalTitle) {
      modalTitle.focus();
    }
    
    // Trap focus within modal
    this.trapFocus(this.modal);
  }
  
  closeModal() {
    if (!this.modal) return;
    
    this.modal.classList.remove('active');
    this.modal.setAttribute('aria-hidden', 'true');
    
    // Re-enable body scroll
    document.body.style.overflow = '';
    
    // Return focus to the card that opened the modal
    if (this.currentProject) {
      const card = document.querySelector(`[data-project-id="${this.currentProject.id}"]`);
      if (card) {
        card.focus();
      }
    }
    
    this.currentProject = null;
  }
  
  populateModal(project) {
    if (!this.modal) return;
    
    // Update modal content
    const modalTitle = this.modal.querySelector('#modal-title');
    const modalImage = this.modal.querySelector('.modal-project-image');
    const modalDescription = this.modal.querySelector('.modal-project-description');
    const modalFeatures = this.modal.querySelector('.modal-project-features');
    const modalTechTags = this.modal.querySelector('.modal-tech-tags');
    const modalTechnicalDetails = this.modal.querySelector('.modal-technical-details');
    const modalLinks = this.modal.querySelector('.modal-project-links');
    
    if (modalTitle) modalTitle.textContent = project.title;
    
    if (modalImage) {
      modalImage.src = project.image;
      modalImage.alt = `${project.title} Screenshot`;
    }
    
    if (modalDescription) {
      modalDescription.textContent = project.detailedDescription;
    }
    
    if (modalFeatures) {
      modalFeatures.innerHTML = project.features.map(feature => 
        `<li>${feature}</li>`
      ).join('');
    }
    
    if (modalTechTags) {
      modalTechTags.innerHTML = project.technologies.map(tech => 
        `<span class="tech-tag" data-tech="${tech}">${tech}</span>`
      ).join('');
    }
    
    if (modalTechnicalDetails) {
      modalTechnicalDetails.innerHTML = Object.entries(project.technicalDetails).map(([key, value]) => 
        `<div class="technical-item">
          <h5>${key}</h5>
          <p>${value}</p>
        </div>`
      ).join('');
    }
    
    if (modalLinks) {
      modalLinks.innerHTML = project.links.map(link => 
        `<a href="${link.url}" class="project-link ${link.type === 'github' ? 'secondary' : ''}" target="_blank" rel="noopener noreferrer">
          <span class="project-link-icon">${link.icon}</span>
          <span class="project-link-text">${link.label}</span>
        </a>`
      ).join('');
    }
  }
  
  trapFocus(element) {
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
  
  initAnimations() {
    if (this.isReduced || typeof gsap === 'undefined') return;
    
    this.initCardAnimations();
    this.initHoverEffects();
  }
  
  initCardAnimations() {
    // Animate cards when they come into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCard(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    this.projectCards.forEach(card => {
      observer.observe(card);
    });
  }
  
  animateCard(card) {
    if (this.isReduced) return;
    
    const image = card.querySelector('.project-image');
    const content = card.querySelector('.project-content');
    const techTags = card.querySelectorAll('.tech-tag');
    const features = card.querySelectorAll('.project-features li');
    const links = card.querySelectorAll('.project-link');
    
    const tl = gsap.timeline();
    
    tl.fromTo(card, 
      { 
        opacity: 0, 
        y: 50, 
        scale: 0.9,
        rotationY: -15
      },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        rotationY: 0,
        duration: 0.8, 
        ease: 'back.out(1.7)' 
      }
    )
    .fromTo(image, 
      { 
        scale: 1.2, 
        opacity: 0 
      },
      { 
        scale: 1, 
        opacity: 1,
        duration: 0.6, 
        ease: 'power2.out' 
      }, '-=0.6'
    )
    .fromTo(content.children, 
      { 
        y: 30, 
        opacity: 0 
      },
      { 
        y: 0, 
        opacity: 1,
        duration: 0.5, 
        ease: 'power2.out',
        stagger: 0.1 
      }, '-=0.4'
    )
    .fromTo(techTags, 
      { 
        scale: 0, 
        rotation: -180 
      },
      { 
        scale: 1, 
        rotation: 0,
        duration: 0.4, 
        ease: 'back.out(1.7)',
        stagger: 0.05 
      }, '-=0.3'
    )
    .fromTo(features, 
      { 
        x: -20, 
        opacity: 0 
      },
      { 
        x: 0, 
        opacity: 1,
        duration: 0.3, 
        ease: 'power2.out',
        stagger: 0.05 
      }, '-=0.2'
    )
    .fromTo(links, 
      { 
        y: 20, 
        opacity: 0 
      },
      { 
        y: 0, 
        opacity: 1,
        duration: 0.4, 
        ease: 'back.out(1.7)',
        stagger: 0.1 
      }, '-=0.1'
    );
  }
  
  initHoverEffects() {
    this.projectCards.forEach(card => {
      this.addCardHoverEffects(card);
    });
  }
  
  addCardHoverEffects(card) {
    if (this.isReduced) return;
    
    const image = card.querySelector('.project-image img');
    const techTags = card.querySelectorAll('.tech-tag');
    const features = card.querySelectorAll('.project-features li');
    const links = card.querySelectorAll('.project-link');
    
    // Card tilt effect with mouse movement
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Image zoom
      gsap.to(image, {
        scale: 1.15,
        duration: 0.5,
        ease: 'power2.out'
      });
      
      // Tech tags animation
      gsap.to(techTags, {
        y: -3,
        duration: 0.3,
        ease: 'power2.out',
        stagger: 0.05
      });
      
      // Features animation
      gsap.to(features, {
        x: 6,
        duration: 0.3,
        ease: 'power2.out',
        stagger: 0.02
      });
      
      // Links animation
      gsap.to(links, {
        scale: 1.05,
        duration: 0.3,
        ease: 'back.out(1.7)',
        stagger: 0.05
      });
    });
    
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        scale: 1,
        rotationX: 0,
        rotationY: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      gsap.to(image, {
        scale: 1,
        duration: 0.5,
        ease: 'power2.out'
      });
      
      gsap.to(techTags, {
        y: 0,
        duration: 0.3,
        ease: 'power2.out',
        stagger: 0.02
      });
      
      gsap.to(features, {
        x: 0,
        duration: 0.3,
        ease: 'power2.out',
        stagger: 0.01
      });
      
      gsap.to(links, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
        stagger: 0.02
      });
    });
    
    // Mouse move tilt effect
    card.addEventListener('mousemove', (e) => {
      if (this.isReduced) return;
      
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / centerY * -8;
      const rotateY = (x - centerX) / centerX * 8;
      
      gsap.to(card, {
        rotationX: rotateX,
        rotationY: rotateY,
        duration: 0.3,
        ease: 'power2.out',
        transformPerspective: 1000
      });
    });
  }
  
  // Public methods for external control
  refreshProjects() {
    this.renderProjects();
    this.initAnimations();
  }
  
  addProject(projectData) {
    projectsData.push(projectData);
    this.refreshProjects();
  }
  
  removeProject(projectId) {
    const index = projectsData.findIndex(p => p.id === projectId);
    if (index > -1) {
      projectsData.splice(index, 1);
      this.refreshProjects();
    }
  }
}

// ===================================
// INITIALIZATION
// ===================================

// Initialize projects section when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const projectsSection = new ProjectsSection();
  
  // Make available globally for debugging
  window.projectsSection = projectsSection;
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ProjectsSection, projectsData };
}