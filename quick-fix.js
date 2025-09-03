/**
 * QUICK FIX - Run this in browser console to make all sections visible
 * Copy and paste this entire code into the browser console (F12)
 */

console.log('🔧 QUICK FIX: Making all sections visible...');

// Force all sections to be visible
const sections = ['home', 'about', 'skills', 'projects', 'contact'];
sections.forEach(id => {
    const section = document.getElementById(id);
    if (section) {
        section.style.display = 'block';
        section.style.opacity = '1';
        section.style.visibility = 'visible';
        section.style.position = 'relative';
        section.style.zIndex = '1';
        console.log(`✅ Fixed: ${id} section`);
    } else {
        console.log(`❌ Not found: ${id} section`);
    }
});

// Force all containers and content to be visible
const contentSelectors = [
    '.hero-section',
    '.hero-container', 
    '.hero-content',
    '.hero-title',
    '.title-line',
    '.hero-subtitle',
    '.subtitle-text',
    '.description-text',
    '.cta-button',
    '.about-section',
    '.about-content',
    '.skills-section',
    '.skills-grid',
    '.skill-category',
    '.projects-section',
    '.projects-grid',
    '.project-card',
    '.contact-section',
    '.contact-form',
    '.container',
    '.section-title'
];

contentSelectors.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
        element.style.opacity = '1';
        element.style.visibility = 'visible';
        element.style.display = element.tagName === 'SECTION' ? 'block' : '';
        element.style.transform = 'none';
    });
    if (elements.length > 0) {
        console.log(`✅ Fixed ${elements.length} elements: ${selector}`);
    }
});

// Fix AOS elements
const aosElements = document.querySelectorAll('[data-aos]');
aosElements.forEach(element => {
    element.style.opacity = '1';
    element.style.transform = 'none';
    element.classList.add('aos-animate');
});
console.log(`✅ Fixed ${aosElements.length} AOS elements`);

// Ensure project hover effects work
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.style.opacity = '1';
    card.style.visibility = 'visible';
    card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
});
console.log(`✅ Fixed ${projectCards.length} project cards with hover effects`);

// Force body to be visible
document.body.style.opacity = '1';
document.body.style.visibility = 'visible';

console.log('🎉 QUICK FIX COMPLETE!');
console.log('📋 All sections should now be visible:');
console.log('   ✅ Home (Hero) section');
console.log('   ✅ About section'); 
console.log('   ✅ Skills section');
console.log('   ✅ Projects section');
console.log('   ✅ Contact section');
console.log('🎨 Project hover effects should work');
console.log('🔄 Refresh page if needed');

// Test section visibility
setTimeout(() => {
    console.log('\n🔍 VISIBILITY CHECK:');
    sections.forEach(id => {
        const section = document.getElementById(id);
        if (section) {
            const styles = window.getComputedStyle(section);
            const visible = styles.opacity !== '0' && styles.display !== 'none';
            console.log(`${visible ? '✅' : '❌'} ${id}: opacity=${styles.opacity}, display=${styles.display}`);
        }
    });
}, 1000);