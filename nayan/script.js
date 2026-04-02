/* ============================================
   JAVASCRIPT - Nayan Adhikari Portfolio
   ============================================ */

// ============================================
// SKILL DETAILS DATA
// ============================================

const skillsData = {
    html: {
        title: 'HTML',
        icon: 'fab fa-html5',
        description: 'HyperText Markup Language is the foundation of web development. I create semantic, accessible, and well-structured HTML documents that form the backbone of responsive websites.',
        proficiency: 95,
        features: [
            'Semantic HTML5 markup',
            'SEO-optimized structure',
            'Accessible forms and components',
            'Cross-browser compatibility',
            'Clean and maintainable code',
            'Web accessibility (WCAG)'
        ]
    },
    css: {
        title: 'CSS',
        icon: 'fab fa-css3-alt',
        description: 'Cascading Style Sheets allow me to create beautiful, responsive designs. I specialize in modern CSS techniques including Flexbox, Grid, and CSS animations for stunning visual experiences.',
        proficiency: 90,
        features: [
            'Flexbox & Grid layouts',
            'Responsive design',
            'CSS animations & transitions',
            'CSS preprocessing (SCSS)',
            'Mobile-first approach',
            'Performance optimization'
        ]
    },
    javascript: {
        title: 'JavaScript',
        icon: 'fab fa-js-square',
        description: 'JavaScript enables dynamic and interactive web experiences. I write clean, efficient vanilla JavaScript code for DOM manipulation, event handling, and complex client-side functionality.',
        proficiency: 88,
        features: [
            'DOM manipulation',
            'Event handling',
            'ES6+ syntax',
            'Asynchronous programming',
            'API integration',
            'Performance optimization'
        ]
    },
    firebase: {
        title: 'Firebase',
        icon: 'fas fa-fire',
        description: 'Firebase is a powerful backend platform by Google. I leverage Firebase for real-time databases, authentication, hosting, and cloud functions to build scalable applications.',
        proficiency: 85,
        features: [
            'Real-time database',
            'Firebase authentication',
            'Cloud Firestore',
            'Firebase hosting',
            'Cloud functions',
            'Analytics integration'
        ]
    },
    responsive: {
        title: 'Responsive Design',
        icon: 'fas fa-mobile-alt',
        description: 'Creating websites that work flawlessly across all devices is essential. I build mobile-first, responsive designs that adapt beautifully to different screen sizes.',
        proficiency: 92,
        features: [
            'Mobile-first approach',
            'Media queries',
            'Flexible layouts',
            'Touch-friendly interfaces',
            'Cross-device testing',
            'Performance optimization'
        ]
    },
    webdev: {
        title: 'Web Development',
        icon: 'fas fa-code',
        description: 'Full-stack web development expertise combining frontend and backend skills. I build complete web applications with modern technologies and best practices.',
        proficiency: 89,
        features: [
            'Frontend development',
            'Backend integration',
            'REST API design',
            'Database management',
            'Version control (Git)',
            'Deployment & DevOps'
        ]
    }
};

// ============================================
// MOBILE MENU FUNCTIONALITY
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ============================================
// SKILL MODAL FUNCTIONALITY
// ============================================

const skillModal = document.getElementById('skillModal');
const skillModalClose = document.querySelector('.skill-modal-close');
const skillCards = document.querySelectorAll('.skill-card');

// Open skill modal when card is clicked
skillCards.forEach(card => {
    card.addEventListener('click', () => {
        const skillType = card.getAttribute('data-skill');
        const skill = skillsData[skillType];

        if (skill) {
            // Update modal content
            document.getElementById('skillModalTitle').textContent = skill.title;
            document.getElementById('skillModalIcon').className = skill.icon;
            document.getElementById('skillModalDescription').textContent = skill.description;
            document.getElementById('proficiencyText').textContent = skill.proficiency + '% Proficiency';

            // Set proficiency bar width
            const proficiencyFill = document.getElementById('proficiencyFill');
            proficiencyFill.style.width = '0%';
            setTimeout(() => {
                proficiencyFill.style.width = skill.proficiency + '%';
            }, 50);

            // Populate features list
            const featuresList = document.getElementById('skillFeatures');
            featuresList.innerHTML = '';
            skill.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                featuresList.appendChild(li);
            });

            // Show modal
            skillModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });

    // Add cursor pointer to skill cards
    card.style.cursor = 'pointer';
});

// Close modal when close button is clicked
if (skillModalClose) {
    skillModalClose.addEventListener('click', () => {
        skillModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside the modal content
skillModal.addEventListener('click', (e) => {
    if (e.target === skillModal) {
        skillModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && skillModal.classList.contains('active')) {
        skillModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ============================================
// SMOOTH SCROLLING
// ============================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Smooth scroll for CTA buttons
const ctaButtons = document.querySelectorAll('a[href^="#"]');
ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const href = button.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// NAVBAR STICKY EFFECT
// ============================================

const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll(
    '.service-card, .portfolio-card, .skill-card'
);

animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease forwards';
    observer.observe(element);
});

// ============================================
// PORTFOLIO CARDS STAGGER ANIMATION
// ============================================

const portfolioCards = document.querySelectorAll('.portfolio-card');
portfolioCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// ============================================
// CONTACT FORM HANDLING
// ============================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validate form
        if (!name || !email || !message) {
            showFormMessage('Please fill in all fields', 'error');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }

        // Success message
        showFormMessage(
            'Thank you for your message! I will get back to you soon.',
            'success'
        );

        // Reset form
        contactForm.reset();

        // Clear message after 5 seconds
        setTimeout(() => {
            formMessage.classList.remove('success', 'error');
            formMessage.style.display = 'none';
        }, 5000);
    });
}

// Function to display form message
function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.classList.remove('success', 'error');
    formMessage.classList.add(type);
    formMessage.style.display = 'block';
}

// ============================================
// ACTIVE NAV LINK HIGHLIGHTING
// ============================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// TYPING ANIMATION (Optional Enhancement)
// ============================================

function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Apply typing animation to hero title
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const titleText = heroTitle.textContent;
        typeWriter(heroTitle, titleText, 50);
    }
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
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

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

// ============================================
// PARALLAX EFFECT (Optional)
// ============================================

const parallaxElements = document.querySelectorAll('.hero-image, .profile-placeholder');

if (parallaxElements.length > 0) {
    window.addEventListener(
        'scroll',
        throttle(() => {
            parallaxElements.forEach(element => {
                const scrollPosition = window.pageYOffset;
                const elementPosition = element.offsetTop;
                const distance = scrollPosition - elementPosition;

                if (Math.abs(distance) < window.innerHeight) {
                    element.style.transform = `translateY(${distance * 0.1}px)`;
                }
            });
        }, 16)
    );
}

// ============================================
// PRELOAD IMAGES
// ============================================

function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const imageToLoad = new Image();
        imageToLoad.src = img.src;
    });
}

document.addEventListener('DOMContentLoaded', preloadImages);

// ============================================
// PAGE LOAD ANIMATIONS
// ============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';

    // Trigger fade-in animations
    const fadeInElements = document.querySelectorAll('.fade-in');
    fadeInElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// ============================================
// SERVICE CARDS HOVER EFFECT
// ============================================

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// ============================================
// CONTACT INFORMATION INTERACTION
// ============================================

const contactItems = document.querySelectorAll('.contact-item');

contactItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(10px)';
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0)';
    });
});

// ============================================
// SCROLL TO TOP FUNCTIONALITY
// ============================================

function createScrollToTopButton() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        z-index: 999;
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        transition: all 0.3s ease;
    `;

    document.body.appendChild(scrollToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'flex';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollToTopBtn.addEventListener('mouseenter', () => {
        scrollToTopBtn.style.transform = 'translateY(-5px)';
    });

    scrollToTopBtn.addEventListener('mouseleave', () => {
        scrollToTopBtn.style.transform = 'translateY(0)';
    });
}

document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }

    // Scroll to top on Home key
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Scroll to bottom on End key
    if (e.key === 'End') {
        e.preventDefault();
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
});

// ============================================
// CONSOLE GREETING
// ============================================

console.log(
    '%c🚀 Welcome to Nayan Adhikari\'s Portfolio!',
    'font-size: 20px; font-weight: bold; color: #667eea;'
);
console.log(
    '%cProfessional Website Developer',
    'font-size: 14px; color: #764ba2;'
);
console.log(
    '%cFeel free to explore the website and check out the portfolio sections!',
    'font-size: 12px; color: #666;'
);
