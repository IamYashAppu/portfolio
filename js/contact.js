/* ===================================
   CONTACT SECTION FUNCTIONALITY
   =================================== */

class ContactManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupContactInteractions();
        this.setupFormHandling();
        this.setupSocialIconAnimations();
        this.setupContactCardAnimations();
        this.setupMobileEnhancements();
        this.setupAccessibilityFeatures();
    }

    setupContactInteractions() {
        // Add click handlers for contact cards
        const contactCards = document.querySelectorAll('.contact-card');
        
        contactCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const link = card.querySelector('.contact-link');
                if (link && e.target !== link) {
                    // Trigger the link click if clicking on the card but not directly on the link
                    link.click();
                }
            });
        });

        // Add special handling for contact links
        const contactLinks = document.querySelectorAll('[data-contact]');
        
        contactLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const contactType = link.getAttribute('data-contact');
                this.handleContactAction(contactType, link, e);
            });
        });
    }

    handleContactAction(type, link, event) {
        // Add visual feedback
        this.addClickFeedback(link);

        switch (type) {
            case 'email':
                // Email is handled by mailto: link naturally
                this.showToast('Opening email client...', 'info');
                break;
            case 'phone':
                // Phone is handled by tel: link naturally
                this.showToast('Initiating call...', 'info');
                break;
            case 'linkedin':
            case 'github':
                // External links open in new tab naturally
                this.showToast('Opening in new tab...', 'info');
                break;
        }
    }

    setupSocialIconAnimations() {
        const socialIcons = document.querySelectorAll('.social-icon');
        
        socialIcons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                this.animateSocialIcon(icon, 'enter');
            });
            
            icon.addEventListener('mouseleave', () => {
                this.animateSocialIcon(icon, 'leave');
            });

            icon.addEventListener('click', (e) => {
                const socialType = icon.getAttribute('data-social');
                this.handleSocialClick(socialType, icon, e);
            });
        });
    }

    animateSocialIcon(icon, action) {
        const iconWrapper = icon.querySelector('.icon-wrapper');
        const iconLabel = icon.querySelector('.icon-label');
        
        if (action === 'enter') {
            // Add entrance animation
            gsap.to(iconWrapper, {
                scale: 1.1,
                y: -8,
                duration: 0.3,
                ease: "back.out(1.7)"
            });
            
            gsap.to(iconLabel, {
                y: -2,
                duration: 0.3,
                ease: "power2.out"
            });
        } else {
            // Reset animation
            gsap.to(iconWrapper, {
                scale: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(iconLabel, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        }
    }

    handleSocialClick(type, icon, event) {
        // Add click animation
        const iconWrapper = icon.querySelector('.icon-wrapper');
        
        gsap.to(iconWrapper, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut"
        });

        // Show appropriate message
        const messages = {
            'linkedin': 'Opening LinkedIn profile...',
            'github': 'Opening GitHub profile...',
            'email': 'Opening email client...',
            'phone': 'Initiating call...'
        };

        this.showToast(messages[type] || 'Opening link...', 'info');
    }

    setupContactCardAnimations() {
        const contactCards = document.querySelectorAll('.contact-card');
        
        contactCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animateContactCard(card, 'enter');
            });
            
            card.addEventListener('mouseleave', () => {
                this.animateContactCard(card, 'leave');
            });
        });
    }

    animateContactCard(card, action) {
        const icon = card.querySelector('.contact-icon');
        const title = card.querySelector('.contact-title');
        const text = card.querySelector('.contact-text');
        const actionText = card.querySelector('.contact-action');
        
        if (action === 'enter') {
            // Entrance animations
            gsap.to(icon, {
                scale: 1.1,
                rotation: 5,
                duration: 0.3,
                ease: "back.out(1.7)"
            });
            
            gsap.to(title, {
                x: 5,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(text, {
                x: 5,
                duration: 0.3,
                delay: 0.05,
                ease: "power2.out"
            });
            
            gsap.to(actionText, {
                opacity: 1,
                y: 0,
                duration: 0.3,
                delay: 0.1,
                ease: "power2.out"
            });
        } else {
            // Reset animations
            gsap.to(icon, {
                scale: 1,
                rotation: 0,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to([title, text], {
                x: 0,
                duration: 0.3,
                ease: "power2.out"
            });
            
            gsap.to(actionText, {
                opacity: 0,
                y: 10,
                duration: 0.2,
                ease: "power2.out"
            });
        }
    }

    setupFormHandling() {
        const form = document.getElementById('contact-form');
        const inputs = form.querySelectorAll('.form-input');
        
        // Setup floating label animations
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                this.animateLabel(input, 'focus');
            });
            
            input.addEventListener('blur', () => {
                this.animateLabel(input, 'blur');
            });
            
            input.addEventListener('input', () => {
                this.validateInput(input);
            });
        });

        // Setup form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission(form);
        });
    }

    animateLabel(input, action) {
        const label = input.nextElementSibling;
        const border = input.parentElement.querySelector('.input-border');
        
        if (action === 'focus') {
            gsap.to(border, {
                width: '100%',
                duration: 0.3,
                ease: "power2.out"
            });
        } else {
            if (!input.value) {
                gsap.to(border, {
                    width: '0%',
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        }
    }

    validateInput(input) {
        const value = input.value.trim();
        const inputWrapper = input.parentElement;
        
        // Remove existing validation classes
        inputWrapper.classList.remove('valid', 'invalid');
        
        // Basic validation
        let isValid = false;
        
        switch (input.type) {
            case 'email':
                isValid = this.isValidEmail(value);
                break;
            case 'text':
                isValid = value.length >= 2;
                break;
            default:
                isValid = value.length > 0;
        }
        
        if (value.length > 0) {
            inputWrapper.classList.add(isValid ? 'valid' : 'invalid');
        }
        
        return isValid;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    handleFormSubmission(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate all inputs
        const inputs = form.querySelectorAll('.form-input');
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!this.validateInput(input)) {
                isFormValid = false;
            }
        });
        
        if (!isFormValid) {
            this.showToast('Please fill in all fields correctly.', 'error');
            return;
        }
        
        // Animate submit button
        const submitButton = form.querySelector('.submit-button');
        this.animateSubmitButton(submitButton, 'loading');
        
        // Simulate form submission (replace with actual submission logic)
        setTimeout(() => {
            this.simulateFormSubmission(data, submitButton, form);
        }, 2000);
    }

    animateSubmitButton(button, state) {
        const buttonText = button.querySelector('.button-text');
        const buttonIcon = button.querySelector('.button-icon');
        
        if (state === 'loading') {
            button.disabled = true;
            buttonText.textContent = 'Sending...';
            
            gsap.to(buttonIcon, {
                rotation: 360,
                duration: 1,
                repeat: -1,
                ease: "none"
            });
        } else if (state === 'success') {
            button.disabled = false;
            buttonText.textContent = 'Message Sent!';
            
            gsap.killTweensOf(buttonIcon);
            gsap.set(buttonIcon, { rotation: 0 });
            
            // Reset after delay
            setTimeout(() => {
                buttonText.textContent = 'Send Message';
            }, 3000);
        } else if (state === 'error') {
            button.disabled = false;
            buttonText.textContent = 'Try Again';
            
            gsap.killTweensOf(buttonIcon);
            gsap.set(buttonIcon, { rotation: 0 });
            
            // Reset after delay
            setTimeout(() => {
                buttonText.textContent = 'Send Message';
            }, 3000);
        }
    }

    simulateFormSubmission(data, submitButton, form) {
        // This is a simulation - replace with actual form submission logic
        const success = Math.random() > 0.2; // 80% success rate for demo
        
        if (success) {
            this.animateSubmitButton(submitButton, 'success');
            this.showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
            
            // Reset form validation states
            const inputWrappers = form.querySelectorAll('.input-wrapper');
            inputWrappers.forEach(wrapper => {
                wrapper.classList.remove('valid', 'invalid');
            });
        } else {
            this.animateSubmitButton(submitButton, 'error');
            this.showToast('Failed to send message. Please try again.', 'error');
        }
    }

    addClickFeedback(element) {
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        gsap.fromTo(ripple, 
            {
                scale: 0,
                opacity: 0.6,
                backgroundColor: 'rgba(0, 212, 255, 0.3)'
            },
            {
                scale: 2,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out",
                onComplete: () => {
                    ripple.remove();
                }
            }
        );
    }

    setupMobileEnhancements() {
        // Detect mobile device
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        if (isMobile) {
            // Add mobile-specific enhancements
            this.setupTouchFeedback();
            this.setupMobileFormOptimizations();
        }
    }

    setupTouchFeedback() {
        const touchElements = document.querySelectorAll('.contact-card, .social-icon, .submit-button');
        
        touchElements.forEach(element => {
            element.addEventListener('touchstart', (e) => {
                element.style.transform = 'scale(0.98)';
            });
            
            element.addEventListener('touchend', (e) => {
                setTimeout(() => {
                    element.style.transform = '';
                }, 150);
            });
        });
    }

    setupMobileFormOptimizations() {
        const emailInput = document.getElementById('contact-email');
        const phoneInput = document.getElementById('contact-phone');
        
        // Set appropriate input types for mobile keyboards
        if (emailInput) {
            emailInput.setAttribute('inputmode', 'email');
            emailInput.setAttribute('autocomplete', 'email');
        }
        
        // Add phone input if it exists
        if (phoneInput) {
            phoneInput.setAttribute('inputmode', 'tel');
            phoneInput.setAttribute('autocomplete', 'tel');
        }
        
        // Prevent zoom on input focus for iOS
        const inputs = document.querySelectorAll('.form-input');
        inputs.forEach(input => {
            input.style.fontSize = '16px'; // Prevents zoom on iOS
        });
    }

    setupAccessibilityFeatures() {
        // Add keyboard navigation support
        const interactiveElements = document.querySelectorAll('.contact-card, .social-icon');
        
        interactiveElements.forEach(element => {
            // Make elements focusable
            if (!element.hasAttribute('tabindex')) {
                element.setAttribute('tabindex', '0');
            }
            
            // Add keyboard event handlers
            element.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const link = element.querySelector('a') || element;
                    if (link.click) {
                        link.click();
                    }
                }
            });
        });

        // Add ARIA labels for better screen reader support
        this.enhanceAriaLabels();
    }

    enhanceAriaLabels() {
        const contactCards = document.querySelectorAll('.contact-card');
        
        contactCards.forEach(card => {
            const title = card.querySelector('.contact-title');
            const link = card.querySelector('.contact-link');
            
            if (title && link) {
                const ariaLabel = `${title.textContent}: ${link.textContent}`;
                card.setAttribute('aria-label', ariaLabel);
                card.setAttribute('role', 'button');
            }
        });
    }

    showToast(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'polite');
        
        // Style the toast
        Object.assign(toast.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 24px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            fontSize: '14px',
            zIndex: '10000',
            maxWidth: '300px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
        });
        
        // Adjust position for mobile
        if (window.innerWidth <= 768) {
            Object.assign(toast.style, {
                top: '10px',
                right: '10px',
                left: '10px',
                maxWidth: 'none'
            });
        }
        
        // Set background color based on type
        const colors = {
            'info': 'linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)',
            'success': 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            'error': 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
        };
        
        toast.style.background = colors[type] || colors.info;
        
        document.body.appendChild(toast);
        
        // Animate in
        gsap.fromTo(toast, 
            { x: 300, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.3, ease: "back.out(1.7)" }
        );
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            gsap.to(toast, {
                x: 300,
                opacity: 0,
                duration: 0.3,
                ease: "power2.in",
                onComplete: () => {
                    toast.remove();
                }
            });
        }, 4000);
    }
}

// Initialize contact functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ContactManager();
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ContactManager;
}