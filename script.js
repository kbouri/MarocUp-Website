// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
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

// Add loading animation for feature cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards for animation
document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Form validation for application form (if exists)
const applicationForm = document.querySelector('#application-form');
if (applicationForm) {
    applicationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        const requiredFields = this.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('error');
                isValid = false;
            } else {
                field.classList.remove('error');
            }
        });
        
        if (isValid) {
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <h3>Demande envoyée avec succès !</h3>
                <p>Nous avons bien reçu votre candidature. Nous vous contacterons dans les plus brefs délais.</p>
            `;
            
            this.innerHTML = '';
            this.appendChild(successMessage);
        }
    });
}

// File upload preview for pitch deck
const fileInput = document.querySelector('#pitch-deck');
if (fileInput) {
    fileInput.addEventListener('change', function() {
        const fileName = this.files[0]?.name;
        if (fileName) {
            const fileLabel = this.nextElementSibling;
            if (fileLabel) {
                fileLabel.textContent = fileName;
            }
        }
    });
}

// Character counter for pitch description
const pitchTextarea = document.querySelector('#pitch-description');
if (pitchTextarea) {
    const charCounter = document.createElement('div');
    charCounter.className = 'char-counter';
    charCounter.textContent = '0/500';
    pitchTextarea.parentNode.appendChild(charCounter);
    
    pitchTextarea.addEventListener('input', function() {
        const remaining = 500 - this.value.length;
        charCounter.textContent = `${this.value.length}/500`;
        
        if (remaining < 50) {
            charCounter.style.color = '#C8102E';
        } else {
            charCounter.style.color = '#666';
        }
    });
}

// Smooth reveal animation for page elements
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Add some interactive hover effects
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px) scale(1.02)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Initialize tooltips for mentor cards (if they exist)
document.querySelectorAll('.mentor-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const tooltip = this.querySelector('.tooltip');
        if (tooltip) {
            tooltip.style.opacity = '1';
            tooltip.style.visibility = 'visible';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const tooltip = this.querySelector('.tooltip');
        if (tooltip) {
            tooltip.style.opacity = '0';
            tooltip.style.visibility = 'hidden';
        }
    });
});

// LinkedIn Profile Photos Loader
const linkedinProfiles = {
    'karim-bouri-7a570824a': 'https://ui-avatars.com/api/?name=Karim+BOURI&background=C8102E&color=ffffff&size=200&bold=true',
    'mohamed-afeilal': 'https://ui-avatars.com/api/?name=Mohamed+AFEILAL&background=006233&color=ffffff&size=200&bold=true',
    'paul-mathieu-foata-26a884280': 'https://ui-avatars.com/api/?name=Paul+Mathieu+FOATA&background=C8102E&color=ffffff&size=200&bold=true',
    'aymaneboubakry': 'https://ui-avatars.com/api/?name=Aymane+Boubakry&background=006233&color=ffffff&size=200&bold=true',
    'othmane-bennis-459316251': 'https://ui-avatars.com/api/?name=Othmane+Bennis&background=C8102E&color=ffffff&size=200&bold=true'
};

// Function to load LinkedIn profile photos
function loadLinkedInPhotos() {
    document.querySelectorAll('.member-linkedin').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.includes('linkedin.com/in/')) {
            const username = href.split('/in/')[1].replace('/', '');
            const img = link.closest('.team-member').querySelector('.member-photo img');
            const placeholder = link.closest('.team-member').querySelector('.photo-placeholder');
            
            if (linkedinProfiles[username]) {
                img.src = linkedinProfiles[username];
                img.onerror = function() {
                    this.style.display = 'none';
                    placeholder.style.display = 'flex';
                };
            }
        }
    });
}

// Load photos when page loads
document.addEventListener('DOMContentLoaded', loadLinkedInPhotos);

// Team photos are now loaded directly via HTML

// Filter functionality for mentors and jury
const filterButtons = document.querySelectorAll('.filter-btn');
const mentorCards = document.querySelectorAll('.mentor-card, .jury-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        mentorCards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
                card.style.opacity = '1';
            } else {
                const expertise = card.getAttribute('data-expertise');
                if (expertise && expertise.includes(filter)) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                }
            }
        });
    });
});
