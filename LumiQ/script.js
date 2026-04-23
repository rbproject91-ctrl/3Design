/* ========================================
   LumiQ — JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===================== BLOB CURSOR (Hero Section) =====================
    const blobContainer = document.getElementById('blob-container');
    if (blobContainer) {
        const blobs = [
            document.getElementById('blob-0'),
            document.getElementById('blob-1'),
            document.getElementById('blob-2')
        ];
        
        const fastDuration = 0.1;
        const slowDuration = 0.5;
        const fastEase = 'power3.out';
        const slowEase = 'power1.out';

        function updateOffset() {
            const rect = blobContainer.getBoundingClientRect();
            return { left: rect.left, top: rect.top };
        }

        function handleMove(clientX, clientY) {
            const { left, top } = updateOffset();
            blobs.forEach((el, i) => {
                if (!el) return;
                const isLead = i === 0;
                gsap.to(el, {
                    x: clientX - left,
                    y: clientY - top,
                    duration: isLead ? fastDuration : slowDuration,
                    ease: isLead ? fastEase : slowEase
                });
            });
        }

        blobContainer.addEventListener('mousemove', (e) => {
            handleMove(e.clientX, e.clientY);
        });

        blobContainer.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches.length > 0) {
                handleMove(e.touches[0].clientX, e.touches[0].clientY);
            }
        }, { passive: true });
        
        // Initial center position just for landing
        const centerOffset = updateOffset();
        handleMove(centerOffset.left + blobContainer.offsetWidth / 2, centerOffset.top + blobContainer.offsetHeight / 2);
    }

    // ===================== NAVBAR SCROLL EFFECT =====================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(0,0,0,0.85)';
        } else {
            navbar.style.background = 'rgba(0,0,0,0.7)';
        }

        if (currentScroll > lastScroll && currentScroll > 300) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    });

    // ===================== MOBILE MENU =====================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ===================== SMOOTH SCROLL =====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===================== CAROUSEL =====================
    const carousel = document.getElementById('projectCarousel');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');

    if (carousel && prevBtn && nextBtn) {
        const track = carousel.querySelector('.carousel-track');
        const slides = carousel.querySelectorAll('.carousel-slide');
        let currentIndex = 0;
        const gap = 12;

        function getSlideWidth() {
            return slides[0].offsetWidth + gap;
        }

        function updateCarousel() {
            const slideWidth = getSlideWidth();
            const maxIndex = Math.max(0, slides.length - Math.floor(carousel.offsetWidth / slideWidth));
            currentIndex = Math.min(currentIndex, maxIndex);
            track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        }

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        nextBtn.addEventListener('click', () => {
            const slideWidth = getSlideWidth();
            const maxIndex = Math.max(0, slides.length - Math.floor(carousel.offsetWidth / slideWidth));
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        window.addEventListener('resize', updateCarousel);

        // Touch support
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextBtn.click();
                } else {
                    prevBtn.click();
                }
            }
        }, { passive: true });
    }

    // ===================== CUSTOM CURSOR =====================
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    if (cursor && cursorFollower) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let followerX = mouseX;
        let followerY = mouseY;
        let isHoveringMagnetic = false;
        let magneticTarget = null;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // If we are hovering a magnetic button, we attach the follower to the button's center
            if (!isHoveringMagnetic) {
                cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
            }
        });

        const loop = () => {
            if (isHoveringMagnetic && magneticTarget) {
                const rect = magneticTarget.getBoundingClientRect();
                const targetX = rect.left + rect.width / 2;
                const targetY = rect.top + rect.height / 2;
                
                followerX += (targetX - followerX) * 0.15;
                followerY += (targetY - followerY) * 0.15;
            } else {
                followerX += (mouseX - followerX) * 0.15;
                followerY += (mouseY - followerY) * 0.15;
            }
            
            cursorFollower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(loop);
        };
        loop();

        const interactables = document.querySelectorAll('a, button, .masonry-card, .project-card, .btn-glow');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                cursorFollower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                cursorFollower.classList.remove('hover');
            });
        });

        // Magnetic Buttons logic
        const magneticElements = document.querySelectorAll('.btn-glow');
        magneticElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                el.style.transform = `translate3d(${x * 0.3}px, ${y * 0.3}px, 0)`;
                isHoveringMagnetic = true;
                magneticTarget = el;
                cursorFollower.classList.add('hover-magnetic');
                cursor.style.opacity = '0';
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = `translate3d(0, 0, 0)`;
                isHoveringMagnetic = false;
                magneticTarget = null;
                cursorFollower.classList.remove('hover-magnetic');
                cursor.style.opacity = '1';
            });
        });
    }

    // ===================== LENIS SMOOTH SCROLL =====================
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        // Connect GSAP to Lenis
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add((time) => {
                lenis.raf(time * 1000);
            });
            gsap.ticker.lagSmoothing(0);
        }

        // Update fixed anchor tags smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    lenis.scrollTo(target, { offset: -50 });
                }
            });
        });
    }

    // ===================== SCROLL ANIMATIONS =====================
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.dataset.delay) || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // ===================== PARALLAX MASONRY SCALE =====================
    const masonryContainer = document.querySelector('.masonry-container');
    
    if (masonryContainer) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const rect = masonryContainer.getBoundingClientRect();
            const viewHeight = window.innerHeight;
            
            if (rect.top < viewHeight && rect.bottom > 0) {
                const progress = 1 - (rect.top / viewHeight);
                const scale = Math.min(1, 0.88 + progress * 0.12);
                masonryContainer.style.transform = `scale(${scale})`;
            }
        });
    }

    // ===================== NAVBAR ACTIVE LINK =====================
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 200;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollPos >= top && scrollPos < top + height) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
});
