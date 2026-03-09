/* ================================================
   DOCTOR YODDOY & DOCTOR YANISA CLINIC
   Interactive Script — Medical Landing Page
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // ===== MOBILE NAV TOGGLE =====
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close nav on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ===== SCROLL REVEAL ANIMATIONS =====
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = navbar.offsetHeight + 16;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== HERO PANEL INTERACTIVE HOVER =====
    const heroOrtho = document.getElementById('heroOrtho');
    const heroHema = document.getElementById('heroHema');

    if (heroOrtho && heroHema) {
        // Subtle parallax on mouse move within panels
        [heroOrtho, heroHema].forEach(panel => {
            panel.addEventListener('mousemove', (e) => {
                const rect = panel.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                const svg = panel.querySelector('.hero-bg-svg');
                if (svg) {
                    svg.style.transform = `scale(1.05) translate(${x * 15}px, ${y * 15}px)`;
                }
            });

            panel.addEventListener('mouseleave', () => {
                const svg = panel.querySelector('.hero-bg-svg');
                if (svg) {
                    svg.style.transform = 'scale(1) translate(0, 0)';
                }
            });
        });
    }

    // ===== FLOATING BLOOD CELLS ANIMATION (Hematology panel) =====
    const hemaPanel = document.querySelector('.hero-hema .hero-panel-bg');
    if (hemaPanel) {
        // Create floating blood cell particles
        for (let i = 0; i < 8; i++) {
            const cell = document.createElement('div');
            cell.style.cssText = `
                position: absolute;
                width: ${12 + Math.random() * 20}px;
                height: ${12 + Math.random() * 20}px;
                border-radius: 50%;
                border: 1px solid rgba(226, 31, 38, ${0.1 + Math.random() * 0.15});
                background: radial-gradient(circle at 30% 30%, rgba(226,31,38,0.08), transparent);
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: floatParticle ${5 + Math.random() * 8}s ease-in-out infinite;
                animation-delay: ${-Math.random() * 5}s;
                pointer-events: none;
            `;
            hemaPanel.appendChild(cell);
        }
    }

    // Create keyframe animation dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.4;
            }
            25% {
                transform: translate(${15 + Math.random() * 20}px, ${-10 - Math.random() * 15}px) scale(1.1);
                opacity: 0.7;
            }
            50% {
                transform: translate(${-10 - Math.random() * 15}px, ${15 + Math.random() * 20}px) scale(0.95);
                opacity: 0.5;
            }
            75% {
                transform: translate(${10 + Math.random() * 10}px, ${10 + Math.random() * 10}px) scale(1.05);
                opacity: 0.6;
            }
        }
    `;
    document.head.appendChild(style);

    // ===== SPINE VERTEBRAE PULSE ANIMATION (Ortho panel) =====
    const spineEllipses = document.querySelectorAll('.hero-ortho .hero-bg-svg ellipse');
    spineEllipses.forEach((ellipse, i) => {
        ellipse.style.animation = `spinePulse 3s ease-in-out infinite ${i * 0.2}s`;
    });

    const spineStyle = document.createElement('style');
    spineStyle.textContent = `
        @keyframes spinePulse {
            0%, 100% { opacity: 0.15; stroke-width: 1; }
            50% { opacity: 0.3; stroke-width: 1.5; }
        }
    `;
    document.head.appendChild(spineStyle);

    // ===== ACTIVE NAV LINK TRACKING =====
    const sections = document.querySelectorAll('section[id]');

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-80px 0px -50% 0px'
    });

    sections.forEach(section => navObserver.observe(section));

    // ===== WELLNESS CARD STAGGER ANIMATION =====
    const wellnessCards = document.querySelectorAll('.wellness-card');
    wellnessCards.forEach((card, i) => {
        card.style.setProperty('--delay', `${i * 0.1}s`);
    });

    // ===== PRINT MEDIA ADJUSTMENTS =====
    window.addEventListener('beforeprint', () => {
        document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
            el.classList.add('revealed');
        });
    });
});
