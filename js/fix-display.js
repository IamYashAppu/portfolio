/**
 * Immediate Visibility Fix JavaScript
 * Ensures all sections are visible while preserving animations
 */

(function() {
    'use strict';
    
    // Immediate visibility fix for all sections
    function ensureAllSectionsVisible() {
        console.log('🔧 Ensuring all sections are visible...');
        
        // Force all main sections to be visible
        const sections = document.querySelectorAll(`
            .hero-section,
            .about-section, 
            .skills-section,
            .projects-section,
            .certifications-section,
            .achievements-section,
            .contact-section
        `);
        
        sections.forEach(section => {
            if (section) {
                section.style.opacity = '1';
                section.style.visibility = 'visible';
                section.style.display = 'block';
                console.log(`✅ Made visible: ${section.className}`);
            }
        });
        
        // Ensure hero content is visible
        const heroElements = document.querySelectorAll(`
            .hero-container,
            .hero-content,
            .hero-title,
            .title-line,
            .hero-subtitle,
            .subtitle-text,
            .subtitle-divider,
            .description-text,
            .hero-cta,
            .cta-button
        `);
        
        heroElements.forEach(element => {
            if (element) {
                element.style.opacity = '1';
                element.style.visibility = 'visible';
                element.style.transform = 'translateY(0)';
            }
        });
        
        // Ensure section content is visible
        const contentElements = document.querySelectorAll(`
            .container,
            .section-title,
            .about-content,
            .skills-grid,
            .skill-category,
            .projects-grid,
            .project-card,
            .contact-form
        `);
        
        contentElements.forEach(element => {
            if (element) {
                element.style.opacity = '1';
                element.style.visibility = 'visible';
            }
        });
        
        // Fix AOS elements
        const aosElements = document.querySelectorAll('[data-aos]');
        aosElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'none';
            element.classList.add('aos-animate');
        });
        
        console.log(`✅ Fixed visibility for ${sections.length} sections`);
    }
    
    // Ensure project hover effects work
    function ensureProjectHoverEffects() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            // Make sure card is visible
            card.style.opacity = '1';
            card.style.visibility = 'visible';
            
            // Ensure hover effects work
            card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
        
        if (projectCards.length > 0) {
            console.log(`✨ Ensured ${projectCards.length} project cards are visible with hover effects`);
        }
    }
    
    // Check all sections are visible
    function checkSectionVisibility() {
        const sectionIds = ['home', 'about', 'skills', 'projects', 'contact'];
        const missingOrHidden = [];
        
        sectionIds.forEach(id => {
            const section = document.getElementById(id);
            if (!section) {
                missingOrHidden.push(`${id} - not found`);
            } else {
                const styles = window.getComputedStyle(section);
                if (styles.display === 'none' || styles.opacity === '0') {
                    missingOrHidden.push(`${id} - hidden`);
                    // Fix it immediately
                    section.style.display = 'block';
                    section.style.opacity = '1';
                    section.style.visibility = 'visible';
                }
            }
        });
        
        if (missingOrHidden.length > 0) {
            console.log('🔧 Fixed sections:', missingOrHidden);
        } else {
            console.log('✅ All sections are visible');
        }
    }
    
    // Main fix function - run immediately and repeatedly
    function applyImmediateFixes() {
        ensureAllSectionsVisible();
        ensureProjectHoverEffects();
        checkSectionVisibility();
    }
    
    // Apply fixes immediately
    applyImmediateFixes();
    
    // Apply fixes when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyImmediateFixes);
    }
    
    // Apply fixes after page load
    window.addEventListener('load', () => {
        setTimeout(applyImmediateFixes, 100);
        setTimeout(applyImmediateFixes, 500);
        setTimeout(applyImmediateFixes, 1000);
    });
    
    // Provide manual functions
    window.fixDisplayIssues = function() {
        console.log('🔧 Manually fixing all display issues...');
        applyImmediateFixes();
    };
    
    window.showAllSections = function() {
        console.log('👁️ Forcing all sections to be visible...');
        ensureAllSectionsVisible();
        checkSectionVisibility();
    };
    
    window.fixProjectCards = function() {
        console.log('🎨 Fixing project card visibility and hover effects...');
        ensureProjectHoverEffects();
    };
    
    // Monitor and fix continuously for the first 10 seconds
    let fixCount = 0;
    const fixInterval = setInterval(() => {
        fixCount++;
        applyImmediateFixes();
        
        if (fixCount >= 10) {
            clearInterval(fixInterval);
            console.log('✅ Continuous fixing stopped - all sections should be visible');
        }
    }, 1000);
    
    console.log('🚀 Immediate visibility fix script loaded');
    console.log('💡 All sections (home, skills, contact) should now be visible');
})();