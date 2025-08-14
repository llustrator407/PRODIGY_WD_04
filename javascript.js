document.addEventListener('DOMContentLoaded', () => {

    document.body.classList.add('loaded');

    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            lenis.scrollTo(target);
            const mobileMenu = document.getElementById('mobile-menu');
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        });
    });

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    const isMobile = window.innerWidth < 768;
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": isMobile ? 40 : 80, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#3b82f6" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5, "random": true },
            "size": { "value": 3, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#3b82f6", "opacity": 0.4, "width": 1 },
            "move": { "enable": true, "speed": 2, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
            "modes": {
                "grab": { "distance": 140, "line_linked": { "opacity": 1 } },
                "push": { "particles_nb": 4 }
            }
        },
        "retina_detect": true
    });

    const typingTextElement = document.getElementById('typing-text');
    const heroTextContent = document.getElementById('hero-text-content');
    const homeImage = document.getElementById('home-image');
    const textToType = "Mediocre Developer, <br>Exceptional Ideas.";
    let charIndex = 0;

    function startHomeAnimations() {
        homeImage.classList.add('animate-slide-in-left');
        function type() {
            if (charIndex < textToType.length) {
                if (textToType.substring(charIndex, charIndex + 4) === '<br>') {
                    typingTextElement.innerHTML += '<br>';
                    charIndex += 4;
                } else {
                    typingTextElement.innerHTML += textToType.charAt(charIndex);
                    charIndex++;
                }
                setTimeout(type, 70);
            } else {
                document.querySelector('.typing-cursor').style.display = 'none';
                setTimeout(() => {
                    heroTextContent.classList.add('animate');
                }, 100);
            }
        }
        type();
    }
    
    setTimeout(startHomeAnimations, 500);

    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('#main-nav a');

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    };
    
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('fade-in-section')) {
                    entry.target.classList.add('is-visible');
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { rootMargin: '-50% 0px -50% 0px' });

    sections.forEach(section => {
        if (section.classList.contains('fade-in-section')) {
            fadeObserver.observe(section);
        }
        navObserver.observe(section);
    });
});