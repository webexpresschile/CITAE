/* ==== CITAE - Interactividad Básica ==== */

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll para anclas (si hay anclas en el futuro)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Efecto de aparecer al hacer scroll (opcional)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Aplicar observador a secciones
    document.querySelectorAll('.feature, .testimonial, .price-card').forEach(el => {
        el.classList.add('fade-enter');
        observer.observe(el);
    });
    
    // Estilos para animaciones
    const style = document.createElement('style');
    style.textContent = `
        .feature.fade-enter, 
        .testimonial.fade-enter,
        .price-card.fade-enter {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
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