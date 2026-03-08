// Smooth scrolling for navigation links with enhanced effect
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        // Add visual feedback
        this.style.color = '#38BDF8';
        setTimeout(() => {
            this.style.color = '#F1F5F9';
        }, 300);
        
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Enhanced typing effect for hero text
const heroText = "My Projects Showcase";
const heroElement = document.querySelector('#hero h1');
let i = 0;

function typeWriter() {
    if (i < heroText.length) {
        heroElement.innerHTML += heroText.charAt(i);
        i++;
        setTimeout(typeWriter, 80);
    }
}

// Start typing effect when page loads
window.addEventListener('load', () => {
    heroElement.innerHTML = '';
    typeWriter();
    
    // Add fade-in effect to hero content
    document.querySelector('.hero-content').style.animation = 'fadeInUp 1s ease-out forwards';
});

// Add scroll animations with enhanced effects
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.animation = 'none';
        }
    });
}, observerOptions);

document.querySelectorAll('.skill, .project, .education-item, .contact-info').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    el.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(el);
});

// Add interactive glow effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 20px rgba(56, 189, 248, 0.8), 0 8px 25px rgba(14, 165, 233, 0.6)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 4px 15px rgba(56, 189, 248, 0.3)';
    });
});

// Particle effect for background (subtle)
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = Math.random() * 3 + 2 + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 5000);
}

// Create particles less frequently for a cleaner look
setInterval(createParticle, 500);

// Add particle styles dynamically
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    .particle {
        position: absolute;
        top: -10px;
        width: 4px;
        height: 4px;
        background: #38BDF8;
        border-radius: 50%;
        animation: fall linear infinite;
        pointer-events: none;
    }
    @keyframes fall {
        to {
            transform: translateY(100vh);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);