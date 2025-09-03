/**
 * Certifications and Achievements Module
 * Handles dynamic rendering and interactions for certifications and achievements sections
 */

// Certifications data
const certificationsData = [
    {
        id: 1,
        title: "Python (Basic)",
        provider: "HackerRank",
        description: "Fundamental Python programming concepts and problem-solving skills",
        detailedDescription: "Comprehensive assessment covering Python syntax, data structures, algorithms, and object-oriented programming principles.",
        date: "2024",
        icon: "🐍",
        skills: ["Python", "Problem Solving", "Data Structures", "OOP"]
    },
    {
        id: 2,
        title: "Problem Solving (Basic)",
        provider: "HackerRank", 
        description: "Algorithmic thinking and computational problem-solving techniques",
        detailedDescription: "Evaluation of algorithmic thinking, data structure implementation, and efficient problem-solving methodologies.",
        date: "2024",
        icon: "🧩",
        skills: ["Algorithms", "Data Structures", "Logic", "Optimization"]
    },
    {
        id: 3,
        title: "SQL (Basic)",
        provider: "HackerRank",
        description: "Database querying and data manipulation using SQL",
        detailedDescription: "Assessment of SQL fundamentals including SELECT statements, JOINs, aggregations, and database design principles.",
        date: "2024",
        icon: "🗄️",
        skills: ["SQL", "Database Design", "Data Analysis", "Queries"]
    }
];

// Achievements data
const achievementsData = [
    {
        id: 1,
        title: "Smart India Hackathon (SIH) 2024",
        description: "Participated in India's premier hackathon, collaborating on innovative technology solutions",
        detailedDescription: "Collaborated with a team of 6 members to develop innovative solutions for real-world problems. Gained experience in rapid prototyping, teamwork, and presenting technical solutions to industry experts.",
        date: "2024",
        icon: "🏆",
        tags: ["Hackathon", "Innovation", "Teamwork", "Problem Solving"],
        category: "Competition"
    },
    {
        id: 2,
        title: "Technical Club Memberships",
        description: "Active member of various technical clubs, contributing to community learning and development",
        detailedDescription: "Actively participated in coding clubs, AI/ML societies, and developer communities. Contributed to peer learning sessions, code reviews, and collaborative projects.",
        date: "2023-2024",
        icon: "👥",
        tags: ["Leadership", "Community", "Collaboration", "Mentoring"],
        category: "Community"
    },
    {
        id: 3,
        title: "Workshop Completions",
        description: "Successfully completed multiple technical workshops on emerging technologies and development practices",
        detailedDescription: "Completed workshops on React Native development, Firebase integration, AI/ML fundamentals, and modern web development practices. Gained hands-on experience with industry-standard tools and frameworks.",
        date: "2023-2024",
        icon: "🎓",
        tags: ["Learning", "Technology", "Skill Development", "Workshops"],
        category: "Education"
    }
];

/**
 * Render certifications grid
 */
function renderCertifications() {
    const container = document.getElementById('certifications-container');
    if (!container) return;

    container.innerHTML = '';

    certificationsData.forEach((cert, index) => {
        const certCard = document.createElement('div');
        certCard.className = 'certification-card';
        certCard.setAttribute('data-aos', 'flip-up');
        certCard.setAttribute('data-aos-delay', (index * 100).toString());

        certCard.innerHTML = `
            <div class="certification-card-inner">
                <div class="certification-card-front">
                    <div class="certification-icon">${cert.icon}</div>
                    <h3 class="certification-title">${cert.title}</h3>
                    <p class="certification-provider">${cert.provider}</p>
                    <p class="certification-description">${cert.description}</p>
                    <span class="certification-date">${cert.date}</span>
                </div>
                <div class="certification-card-back">
                    <h3 class="certification-title">${cert.title}</h3>
                    <p class="certification-description">${cert.detailedDescription}</p>
                    <div class="certification-skills">
                        ${cert.skills.map(skill => `<span class="certification-skill">${skill}</span>`).join('')}
                    </div>
                    <span class="certification-date">Earned: ${cert.date}</span>
                </div>
            </div>
        `;

        container.appendChild(certCard);
    });
}

/**
 * Render achievements timeline
 */
function renderAchievements() {
    const container = document.getElementById('achievements-container');
    if (!container) return;

    container.innerHTML = '';

    achievementsData.forEach((achievement, index) => {
        const achievementItem = document.createElement('div');
        achievementItem.className = 'achievement-item';
        achievementItem.setAttribute('data-aos', 'fade-right');
        achievementItem.setAttribute('data-aos-delay', (index * 150).toString());

        achievementItem.innerHTML = `
            <div class="achievement-badge">${achievement.icon}</div>
            <div class="achievement-content" data-achievement-id="${achievement.id}">
                <div class="achievement-header">
                    <h3 class="achievement-title">${achievement.title}</h3>
                    <span class="achievement-date">${achievement.date}</span>
                </div>
                <p class="achievement-description">${achievement.description}</p>
                <div class="achievement-tags">
                    ${achievement.tags.map(tag => `<span class="achievement-tag">${tag}</span>`).join('')}
                </div>
                <button class="achievement-expand-btn" onclick="toggleAchievementDetails(${achievement.id})">
                    <span>View Details</span>
                    <span class="achievement-expand-icon">▼</span>
                </button>
                <div class="achievement-details" id="achievement-details-${achievement.id}">
                    <p>${achievement.detailedDescription}</p>
                    <div class="achievement-meta">
                        <strong>Category:</strong> ${achievement.category}
                    </div>
                </div>
            </div>
        `;

        container.appendChild(achievementItem);
    });
}

/**
 * Toggle achievement details with smooth accordion animation
 */
function toggleAchievementDetails(achievementId) {
    const detailsElement = document.getElementById(`achievement-details-${achievementId}`);
    const button = document.querySelector(`[data-achievement-id="${achievementId}"] .achievement-expand-btn`);
    
    if (!detailsElement || !button) return;

    const isExpanded = detailsElement.classList.contains('expanded');
    
    if (isExpanded) {
        detailsElement.classList.remove('expanded');
        button.classList.remove('expanded');
        button.querySelector('span:first-child').textContent = 'View Details';
    } else {
        detailsElement.classList.add('expanded');
        button.classList.add('expanded');
        button.querySelector('span:first-child').textContent = 'Hide Details';
    }
}

/**
 * Initialize certifications and achievements sections
 */
function initializeCertificationsAndAchievements() {
    // Render sections
    renderCertifications();
    renderAchievements();

    // Add scroll animations
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }

    // Add intersection observer for progressive loading animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe certification cards
    document.querySelectorAll('.certification-card').forEach(card => {
        observer.observe(card);
    });

    // Observe achievement items
    document.querySelectorAll('.achievement-item').forEach(item => {
        observer.observe(item);
    });
}

/**
 * Add progressive loading animation styles
 */
function addProgressiveAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .certification-card,
        .achievement-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .certification-card.animate-in,
        .achievement-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .certification-card:nth-child(1) { transition-delay: 0.1s; }
        .certification-card:nth-child(2) { transition-delay: 0.2s; }
        .certification-card:nth-child(3) { transition-delay: 0.3s; }
        
        .achievement-item:nth-child(1) { transition-delay: 0.1s; }
        .achievement-item:nth-child(2) { transition-delay: 0.3s; }
        .achievement-item:nth-child(3) { transition-delay: 0.5s; }
    `;
    document.head.appendChild(style);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    addProgressiveAnimationStyles();
    initializeCertificationsAndAchievements();
});

// Make toggleAchievementDetails globally available
window.toggleAchievementDetails = toggleAchievementDetails;