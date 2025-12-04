// Enhanced Background shapes generation and animation
function createFloatingShapes() {
    const shapesContainer = document.querySelector('.background-shapes');

    // Clear existing dynamic shapes
    shapesContainer.innerHTML = '';

    // Create 25+ dynamic shapes with more variety
    for (let i = 0; i < 25; i++) {
        const shape = document.createElement('div');
        shape.className = 'shape dynamic-shape';

        // Random size (tiny to medium)
        const size = Math.random() * 80 + 15;
        shape.style.width = size + 'px';
        shape.style.height = size + 'px';

        // Random starting position
        shape.style.top = Math.random() * 120 + '%';
        shape.style.left = Math.random() * 100 + '%';

        // Varied animation properties
        const duration = (Math.random() * 25 + 15).toFixed(1);
        const delay = Math.random() * 15;
        shape.style.animationDuration = duration + 's';
        shape.style.animationDelay = delay + 's';

        // Random shape types and colors
        const shapeTypes = ['50%', '30%', '20%', '0', '40%'];
        const gradients = [
            'linear-gradient(45deg, rgba(138, 43, 226, 0.15), rgba(255, 20, 147, 0.15))',
            'linear-gradient(135deg, rgba(255, 20, 147, 0.25), rgba(138, 43, 226, 0.2))',
            'linear-gradient(90deg, rgba(147, 112, 219, 0.2), rgba(255, 105, 180, 0.25))'
        ];

        shape.style.borderRadius = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
        shape.style.background = gradients[Math.floor(Math.random() * gradients.length)];
        shape.style.opacity = Math.random() * 0.3 + 0.1;

        shapesContainer.appendChild(shape);
    }

    // NEW: Create sparkling particles
    createSparkleParticles();
}

// NEW: Sparkle particles for extra magic ✨
function createSparkleParticles() {
    const shapesContainer = document.querySelector('.background-shapes');

    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particles';

            // Random position across screen
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';

            // Random sparkle timing
            const sparkleDuration = (Math.random() * 3 + 2).toFixed(1);
            particle.style.animationDuration = sparkleDuration + 's';
            particle.style.animationDelay = Math.random() * 5 + 's';

            shapesContainer.appendChild(particle);

            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, (parseFloat(sparkleDuration) + parseFloat(particle.style.animationDelay || 0)) * 1000 + 1000);
        }, i * 200);
    }
}

// Staggered entrance animation for feature cards
function animateFeatureCards() {
    const cards = document.querySelectorAll('.feature-card');

    cards.forEach((card, index) => {
        const delay = parseFloat(card.dataset.delay) || 0;
        setTimeout(() => {
            card.classList.add('animate');
        }, delay * 1000 + index * 100);
    });
}

// Parallax scroll effect
function parallaxScroll() {
    const hero = document.getElementById('hero');
    const heroContent = document.querySelector('.hero-content');

    return function () {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;

        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }

        if (heroContent) {
            heroContent.style.transform = `translateY(${rate * 0.5}px)`;
        }
    };
}

// Smooth hover 3D tilt effect
function addTiltEffect() {
    const buttons = document.querySelectorAll('.cta-button, .feature-card');

    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            button.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                scale(1.02)
            `;
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

// Intersection Observer for scroll-triggered animations
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.feature-card').forEach(card => {
        observer.observe(card);
    });
}

// Continuous particle regeneration
function startParticleRain() {
    setInterval(createSparkleParticles, 8000);
}

// Initialize all effects
document.addEventListener('DOMContentLoaded', () => {
    createFloatingShapes();
    animateFeatureCards();
    addTiltEffect();
    setupScrollAnimations();
    startParticleRain();

    // Parallax scroll listener
    window.addEventListener('scroll', parallaxScroll());

    // Smooth scrolling for better UX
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
});

// Performance optimization: throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

window.addEventListener('scroll', throttle(parallaxScroll(), 16));
