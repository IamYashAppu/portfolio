/**
 * Restore Original Beautiful Animations
 * Run this script to restore the original hero and project animations
 */

(function() {
    console.log('🎨 Restoring original beautiful portfolio animations...');
    
    // Remove any emergency fix classes
    document.body.classList.remove('js-failed', 'performance-mode');
    
    // Remove inline styles that might interfere with animations
    const elementsToReset = document.querySelectorAll(`
        .hero-content,
        .hero-title,
        .title-line,
        .hero-subtitle,
        .subtitle-text,
        .subtitle-divider,
        .description-text,
        .hero-cta,
        .cta-button,
        .project-card,
        [data-aos]
    `);
    
    elementsToReset.forEach(element => {
        // Remove inline styles
        element.style.opacity = '';
        element.style.transform = '';
        element.style.visibility = '';
        element.style.display = '';
        element.style.animation = '';
    });
    
    // Restart GSAP animations if available
    if (typeof gsap !== 'undefined') {
        console.log('🎬 Restarting GSAP animations...');
        
        // Find and restart hero animations
        if (window.heroAnimations) {
            window.heroAnimations.restart();
        }
        
        // Refresh ScrollTrigger if available
        if (gsap.ScrollTrigger) {
            gsap.ScrollTrigger.refresh();
        }
    }
    
    // Restart AOS if available
    if (typeof AOS !== 'undefined') {
        console.log('📜 Refreshing AOS animations...');
        AOS.refresh();
    }
    
    // Ensure project cards have proper hover effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        // Remove any inline styles that might interfere
        card.style.transform = '';
        card.style.boxShadow = '';
        card.style.transition = '';
    });
    
    console.log('✨ Original animations restored!');
    console.log('🎯 Hero animations should now work beautifully');
    console.log('🎨 Project card hover effects should be working');
    console.log('📱 All responsive animations should be active');
    
    // Test hero visibility
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        
        if (heroTitle && heroSubtitle) {
            const titleOpacity = window.getComputedStyle(heroTitle).opacity;
            const subtitleOpacity = window.getComputedStyle(heroSubtitle).opacity;
            
            console.log(`Hero title opacity: ${titleOpacity}`);
            console.log(`Hero subtitle opacity: ${subtitleOpacity}`);
            
            if (titleOpacity === '1' && subtitleOpacity === '1') {
                console.log('✅ Hero section is visible and animations are working!');
            } else {
                console.log('⚠️ Hero section may still need attention');
            }
        }
    }, 1000);
    
})();

// Make it available globally
window.restoreOriginalAnimations = function() {
    const script = document.createElement('script');
    script.src = 'restore-animations.js';
    document.head.appendChild(script);
};

console.log('🚀 Animation restoration script loaded');
console.log('💡 Run restoreOriginalAnimations() to restore beautiful effects');