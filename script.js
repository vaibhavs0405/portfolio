// Remove loading screen when DOM is loaded
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000); // 1s visual minimum for the loading state effect
});

// Cursor Glow Effect
document.addEventListener('mousemove', (e) => {
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow) {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    }
});

// Timeline Interactive Line
function updateTimelineProgress() {
    const timeline = document.querySelector('.timeline');
    const timelineProgress = document.getElementById('timeline-progress');
    
    if (timeline && timelineProgress) {
        const timelineRect = timeline.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        // Calculate progress based on scroll position relative to timeline
        let progress = 0;
        
        // When top of timeline hits the middle of viewport, start progress
        const startPoint = viewportHeight * 0.5;
        const currentPos = startPoint - timelineRect.top;
        const totalHeight = timelineRect.height;
        
        if (currentPos > 0) {
            progress = (currentPos / totalHeight) * 100;
        }
        
        // Clamp between 0 and 100
        progress = Math.max(0, Math.min(100, progress));
        timelineProgress.style.height = `${progress}%`;
    }
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--glass-bg)';
                navLinks.style.backdropFilter = 'blur(12px)';
                navLinks.style.padding = '1rem';
                navLinks.style.borderBottom = '1px solid var(--glass-border)';
            }
        });
    }

    // Typed.js Initialization
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Exploring Artificial Intelligence',
                'Building Machine Learning Models',
                'Natural Language Processing',
                'Full-Stack Software Development'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 1500,
            loop: true,
            cursorChar: '|'
        });
    }

    // Particles.js Initialization
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ["#8b5cf6", "#3b82f6", "#06b6d4"]
                },
                shape: {
                    type: "circle",
                    stroke: {
                        width: 0,
                        color: "#000000"
                    }
                },
                opacity: {
                    value: 0.5,
                    random: false,
                    anim: {
                        enable: false,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#8b5cf6",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 200,
                        line_linked: {
                            opacity: 0.4
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }

    // Vanilla Tilt Initialization
    if (typeof VanillaTilt !== 'undefined') {
        const tiltElements = document.querySelectorAll(".project-card, .achievement-card, .glass-card");
        
        // Apply different tilt settings based on card type
        document.querySelectorAll(".project-card").forEach(el => {
            VanillaTilt.init(el, {
                max: 10,
                speed: 400,
                glare: true,
                "max-glare": 0.2,
                perspective: 1000
            });
        });
        
        document.querySelectorAll(".achievement-card").forEach(el => {
            VanillaTilt.init(el, {
                max: 5,
                speed: 400,
                glare: true,
                "max-glare": 0.1,
                perspective: 1000
            });
        });

        // Generic tilt for other elements
        VanillaTilt.init(document.querySelectorAll(".hover-tilt"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }

    // Carousel Logic for Certifications
    const certsCarousel = document.getElementById('certsCarousel');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (certsCarousel && prevBtn && nextBtn) {
        const scrollAmount = 274; // new width + gap amount to scroll per click
        
        prevBtn.addEventListener('click', () => {
            certsCarousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        
        nextBtn.addEventListener('click', () => {
            certsCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    // Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.reveal');
    const scrollElements = document.querySelectorAll('.show-on-scroll');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => scrollObserver.observe(el));
    scrollElements.forEach(el => scrollObserver.observe(el));

    // Scroll Event Listener
    const sections = document.querySelectorAll('section');
    const navLinksList = document.querySelectorAll('.nav-link');
    const scrollProgress = document.getElementById('scroll-progress');
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        // Update Scroll Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (scrollProgress) {
            scrollProgress.style.width = scrolled + "%";
        }

        // Active Nav Link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
        
        // Dynamic Navbar Background opacity on scroll
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.8)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.4)';
            navbar.style.boxShadow = 'none';
        }
        
        // Update Timeline Progress
        updateTimelineProgress();
    });
    
    // Initial call to timeline progress in case already scrolled down
    updateTimelineProgress();
});
