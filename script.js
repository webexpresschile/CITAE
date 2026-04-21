document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initMarquee();
    initSmoothScroll();
    initParallax();
});

function initNavigation() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    let lastScroll = 0;
    const scrollThreshold = 50;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > scrollThreshold) {
            nav.setAttribute('data-scrolled', '');
        } else {
            nav.removeAttribute('data-scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    if (!animatedElements.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
}

function initMarquee() {
    const track = document.querySelector('.logos-track');
    if (!track) return;

    const logos = track.innerHTML;
    track.innerHTML = logos + logos;
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initParallax() {
    const glows = document.querySelectorAll('.hero-glow');
    if (!glows.length) return;

    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        glows.forEach(glow => {
            glow.style.transform = `translate(${x}px, ${y}px)`;
        });
    }, { passive: true });
}

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

document.addEventListener('beforeunload', () => {
    document.body.classList.remove('loaded');
});