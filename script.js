// ===== CITAE Landing Page - Interactive Features =====

// Smooth scroll behavior for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Navbar background effect on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0px 1px 3px rgba(0, 0, 0, 0.06)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add animation classes to elements
const elementsToAnimate = document.querySelectorAll(
  'section, .problem-card, .feature-card, .step, .pricing-card'
);

elementsToAnimate.forEach(el => {
  el.classList.add('scroll-animate');
  observer.observe(el);
});

// CTA Form handling
const ctaForm = document.querySelector('.cta-form');
if (ctaForm) {
  ctaForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Por favor ingresa un email válido');
      return;
    }
    
    // Simulate form submission
    const btn = this.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = '¡Enviando...';
    btn.disabled = true;
    
    setTimeout(() => {
      btn.textContent = '✓ ¡Revisa tu email!';
      btn.style.background = 'var(--primary-light)';
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.background = '';
        this.reset();
      }, 2500);
    }, 1200);
  });
}

// Button hover effects with transforms
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px) scale(1.01)';
  });
  
  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
  
  btn.addEventListener('mousedown', function() {
    this.style.transform = 'translateY(1px) scale(0.99)';
  });
  
  btn.addEventListener('mouseup', function() {
    this.style.transform = 'translateY(-2px) scale(1.01)';
  });
});

// Cards hover lift effect
const cards = document.querySelectorAll('.problem-card, .feature-card, .pricing-card');
cards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-8px)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// Navbar mobile responsive (future mobile menu)
const navbarMenu = document.querySelector('.navbar-menu');
if (navbarMenu) {
  document.querySelectorAll('.navbar-menu a').forEach(link => {
    link.addEventListener('click', () => {
      // Close mobile menu if needed
      navbarMenu.classList.remove('active');
    });
  });
}

// Initialize Lucide icons if available
if (typeof lucide !== 'undefined') {
  lucide.createIcons();
}

// Log initialization
console.log('✓ CITAE Landing Page loaded - Ready for agendamiento inteligente!');
        }
        .feature.visible,
        .testimonial.visible,
        .price-card.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
    
    // Mensaje de bienvenida (solo para demo)
    console.log('CITAE: Agendamiento inteligente activado ✨');
});