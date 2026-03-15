// ===================================
// Premium Smooth Scroll (Lenis)
// ===================================
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ===================================
// Loading Screen Animation with Video
// ===================================
const loadingScreen = document.getElementById('loading-screen');
const loadingVideo = document.getElementById('loading-video');

function initLoadingScreen() {
    // Disable loading screen completely on mobile devices
    if (window.innerWidth <= 768) {
        if (loadingScreen) loadingScreen.style.display = 'none';
        document.body.classList.remove('loading');
        if (loadingVideo) {
            loadingVideo.pause();
            loadingVideo.removeAttribute('src'); // Free up memory
            loadingVideo.load();
        }
        return;
    }

    // Video event handling
    if (loadingVideo) {
        // Fallback: If video fails to load, continue with black background
        loadingVideo.addEventListener('error', () => {
            console.warn('Loading video failed to load. Using fallback black background.');
        });

        // Pause video when it ends to save resources
        loadingVideo.addEventListener('ended', () => {
            loadingVideo.pause();
        });
    }

    // Timeline:
    // 0-90ms: Black background fade-in (handled by CSS animation)
    // 90-2310ms: Video plays (2.22 seconds = 2220ms)
    // 2310-2400ms: Black background fade-out (90ms)
    // 2400ms: Loading screen removed

    // Stage 1: Fade-out starts at 2310ms
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        document.body.classList.remove('loading');
    }, 2310);

    // Stage 2: Remove loading screen from DOM at 2400ms
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
            // Pause and reset video to save resources
            if (loadingVideo) {
                loadingVideo.pause();
                loadingVideo.currentTime = 0;
            }
        }
    }, 2400);
}

// Initialize loading screen on page load
if (loadingScreen) {
    initLoadingScreen();
}

// ===================================
// Navbar scroll effect
// ===================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
// Force scroll to top on page load
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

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

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const mobileNavOverlay = document.getElementById('mobileNavOverlay');
const mobilePanelClose = document.getElementById('mobilePanelClose');
let scrollPosition = 0;

function closeMobileMenu() {
    navMenu.classList.remove('active');
    mobileMenuToggle.classList.remove('active');
    if (mobileNavOverlay) mobileNavOverlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, scrollPosition);

    // Close all open dropdowns too
    document.querySelectorAll('.dropdown.mobile-open').forEach(d => d.classList.remove('mobile-open'));
}

function openMobileMenu() {
    scrollPosition = window.scrollY;
    navMenu.classList.add('active');
    mobileMenuToggle.classList.add('active');
    if (mobileNavOverlay) mobileNavOverlay.classList.add('active');
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = '100%';
    document.body.classList.add('no-scroll');
}

// Initialize everything on load
document.addEventListener('DOMContentLoaded', () => {


    // 3D Tilt Effect for Cards with Hover Glow
    const tiltCards = document.querySelectorAll('.program-card, .bento-card, .testimonial-card-mq');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 1024) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                scale: 1.04,
                duration: 0.5,
                ease: 'power3.out',
                transformPerspective: 1000
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                duration: 0.7,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });

    // Magnetic Interactions (More refined)
    const magnets = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-icon-link, .nav-link, .google-review__avatar');
    magnets.forEach(magnet => {
        magnet.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 1024) return;
            const bound = magnet.getBoundingClientRect();
            const x = (e.clientX - bound.left - bound.width / 2) * 0.5;
            const y = (e.clientY - bound.top - bound.height / 2) * 0.5;
            gsap.to(magnet, { x, y, duration: 0.3, ease: 'power2.out' });
        });
        magnet.addEventListener('mouseleave', () => {
            gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
        });
    });

    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.contains('active') ? closeMobileMenu() : openMobileMenu();
        });
    }
});

// Panel close button (×)
if (mobilePanelClose) {
    mobilePanelClose.addEventListener('click', closeMobileMenu);
}

// Close menu when clicking the dark overlay
if (mobileNavOverlay) {
    mobileNavOverlay.addEventListener('click', closeMobileMenu);
}

// Tap-to-expand dropdowns on mobile
document.querySelectorAll('.dropdown').forEach(dropdown => {
    const link = dropdown.querySelector('.nav-link');
    if (!link) return;

    link.addEventListener('click', (e) => {
        // Only intercept on mobile
        if (window.innerWidth > 768) return;

        e.preventDefault();
        e.stopPropagation();

        const isOpen = dropdown.classList.contains('mobile-open');

        // Close all others first
        document.querySelectorAll('.dropdown.mobile-open').forEach(d => d.classList.remove('mobile-open'));

        // Toggle this one
        if (!isOpen) {
            dropdown.classList.add('mobile-open');
        }
    });
});

// Close mobile menu when clicking a non-dropdown nav-link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        // Skip if this is a dropdown toggle (handled above)
        if (link.closest('.dropdown')) return;
        if (!navMenu.classList.contains('active')) return;

        e.preventDefault();
        e.stopPropagation();

        const href = link.getAttribute('href');
        closeMobileMenu();

        setTimeout(() => {
            if (href && href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else if (href.includes('.html')) {
                    window.location.href = href; // External page (gallery.html)
                }
            }
        }, 60);
    });
});

// Close mobile menu when clicking dropdown sub-links
document.querySelectorAll('.dropdown-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth > 768) return;
        // Let default onclick fire first, then close the menu
        setTimeout(closeMobileMenu, 100);
    });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Get the submit button to change its state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;

        // Set loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        formMessage.textContent = '';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                if (formMessage) {
                    formMessage.textContent = 'Thank you for your enquiry! We will contact you soon.';
                    formMessage.style.color = 'var(--color-primary)';
                    formMessage.style.marginTop = '1rem';
                    formMessage.style.textAlign = 'center';
                }
                contactForm.reset();
            } else {
                const errorData = await response.json();
                if (Object.hasOwn(errorData, 'errors')) {
                    const errorMessages = errorData.errors.map(error => error.message).join(", ");
                    throw new Error(errorMessages);
                } else {
                    throw new Error('Oops! There was a problem submitting your form');
                }
            }
        } catch (error) {
            if (formMessage) {
                formMessage.textContent = error.message || 'Oops! Something went wrong. Please try again.';
                formMessage.style.color = '#ef4444';
                formMessage.style.marginTop = '1rem';
                setTimeout(() => { formMessage.textContent = ''; }, 5000);
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        }
    });
}

// GSAP Advanced Entrance Animations
document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Staggered cards entrance
        const cardGrids = ['.programs-grid', '.bento-grid', '.testimonials-grid'];
        cardGrids.forEach(grid => {
            const elements = document.querySelector(grid);
            if (elements) {
                gsap.from(elements.children, {
                    opacity: 0,
                    y: 40,
                    stagger: 0.15,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: grid,
                        start: 'top 85%'
                    }
                });
            }
        });

        // Text Split Utility
        const splitTextIntoWords = (selector) => {
            const element = document.querySelector(selector);
            if (!element) return;
            const words = element.innerText.split(' ');
            element.innerHTML = words.map(word => `<span class="text-reveal"><span>${word}</span></span>`).join(' ');
        };

        // Hero Text Reveal
        const initHeroAnimation = () => {
            splitTextIntoWords('.hero-title');

            const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

            heroTl.from('.hero-title .text-reveal span', {
                yPercent: 100,
                stagger: 0.1,
                duration: 1.2
            })
                .from('.hero-subtitle', { opacity: 0, y: 20, duration: 1 }, '-=0.8')
                .from('.hero-tagline', { opacity: 0, y: 20, duration: 1 }, '-=0.8')
                .from('.hero-iso', { opacity: 0, y: 15, duration: 1 }, '-=0.8')
                .from('.hero-cta .btn', { opacity: 0, y: 20, stagger: 0.15, duration: 1 }, '-=0.8');

            // Parallax Section Headers
            gsap.utils.toArray('.section-header').forEach(header => {
                gsap.from(header, {
                    opacity: 0,
                    y: 60,
                    duration: 1.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: header,
                        start: 'top 90%'
                    }
                });
            });

            gsap.to('.hero-background img', {
                yPercent: 20,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });
        };

        if (document.body.classList.contains('loading')) {
            const checkLoadingInterval = setInterval(() => {
                if (!document.body.classList.contains('loading')) {
                    clearInterval(checkLoadingInterval);
                    setTimeout(initHeroAnimation, 300); // Slight delay for smoothness
                }
            }, 100);
        } else {
            setTimeout(initHeroAnimation, 300);
        }

        const fillElements = document.querySelectorAll('.js-fill > span');
        fillElements.forEach(target => {
            const parentFill = target.closest('.js-fill');
            if (parentFill) {
                gsap.to(target, {
                    backgroundPosition: '0% 0',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: parentFill,
                        start: 'top 75%',
                        end: 'top 30%',
                        scrub: 1,
                    }
                });
            }
        });
    }
});

// Bento Grid Scroll Animations
const bentoObserverOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const bentoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            bentoObserver.unobserve(entry.target);
        }
    });
}, bentoObserverOptions);

// Observe all Bento cards
document.querySelectorAll('[data-aos]').forEach(card => {
    bentoObserver.observe(card);
});

/* ===================================
   Modal Logic
   =================================== */
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('programModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const closeModalBtn = document.querySelector('.close-modal');
    const closeModalTrigger = document.querySelector('.close-modal-trigger');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    const programDetails = {
        monthly: {
            title: 'Monthly Plan',
            content: `
                <p>Full access to our comprehensive Karate training program on a flexible month-to-month billing cycle. Ideal for students starting their martial arts journey without long-term commitments.</p>
                <ul>
                    <li><strong>Training Access:</strong> All scheduled classes applicable to belt level.</li>
                    <li><strong>Focus:</strong> From fundamental stances to advanced Shito-Ryu forms and sparring strategies.</li>
                    <li><strong>Benefits:</strong> Top-tier physical conditioning, self-defense mastery, and step-by-step belt progression.</li>
                    <li><strong>Billing:</strong> Renews automatically every month. Cancel anytime.</li>
                </ul>
                <p>Start mastering your mind and body under expert guidance with ultimate flexibility.</p>
            `
        },
        yearly: {
            title: 'Annual Plan (Best Value)',
            content: `
                <p>Commit to a year of excellence and get our absolute best value. The Annual Plan includes everything from the Monthly Plan at a significantly discounted rate.</p>
                <ul>
                    <li><strong>Training Access:</strong> Unrestricted access to all scheduled classes year-round.</li>
                    <li><strong>Focus:</strong> Long-term development, including competition preparation and the Black Belt pathway.</li>
                    <li><strong>Benefits:</strong> Consistent growth, deep mentorship opportunities, and the best financial value.</li>
                    <li><strong>Billing:</strong> One upfront payment covering 12 full months.</li>
                </ul>
                <p>Dedicate yourself to true mastery and lock in our lowest rate for your martial arts journey.</p>
            `
        }
    };

    function openModal(programKey) {
        const data = programDetails[programKey];
        if (data && modal) {
            modalTitle.textContent = data.title;
            modalBody.innerHTML = data.content;
            modal.style.display = 'flex';
            // Trigger reflow
            void modal.offsetWidth;
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }, 300);
        }
    }

    if (openModalBtns) {
        openModalBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent default button behavior
                const programKey = btn.getAttribute('data-program');
                openModal(programKey);
            });
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (closeModalTrigger) {
        closeModalTrigger.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Expose functions to global scope for inline handlers
    window.closeModal = closeModal;
    window.openModal = openModal;
    window.openCertificateModal = openCertificateModal;

    const certificatesData = {
        '2025-2026': ['January']
    };

    function openCertificateModal(year) {
        if (!modal) return;

        const months = certificatesData[year];
        if (!months) return;

        modalTitle.textContent = `Certificates: ${year}`;

        // Build the month selection UI
        let htmlContent = `<div class="certificate-months-grid">`;
        months.forEach(month => {
            htmlContent += `<button class="btn btn-outline month-btn" onclick="showCertificates('${year}', '${month}')">${month}</button>`;
        });
        htmlContent += `</div><div id="certificate-display-area" class="certificate-display-area"></div>`;

        modalBody.innerHTML = htmlContent;
        modal.style.display = 'flex';
        void modal.offsetWidth;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    window.showCertificates = function (year, month) {
        const displayArea = document.getElementById('certificate-display-area');
        if (!displayArea) return;

        // Placeholder for uploaded certificates
        // In a real app, this would fetch images from a server/folder
        displayArea.innerHTML = `
            <h3 class="text-center" style="margin: 2rem 0 1rem; color: var(--color-accent);">${month} ${year}</h3>
            <div class="certificates-gallery">
                <div class="certificate-placeholder">
                    <span>Certificate 1</span>
                </div>
                <div class="certificate-placeholder">
                    <span>Certificate 2</span>
                </div>
                <div class="certificate-placeholder">
                    <span>Certificate 3</span>
                </div>
            </div>
            <p class="text-center" style="margin-top: 1rem; font-size: 0.9rem; color: var(--color-text-muted);">
                (Certificates uploaded by the team will appear here)
            </p>
        `;
    };

    /* --- Certificate / Gallery Lightbox Modal --- */
    const certModal = document.getElementById('cert-modal');
    const certModalImg = document.getElementById('cert-modal-img');
    const certModalTitle = document.getElementById('cert-modal-title');
    const certModalDesc = document.getElementById('cert-modal-desc');
    const certModalClose = document.querySelector('.cert-modal-close');
    const certModalOverlay = document.querySelector('.cert-modal-overlay');

    if (certModal) {
        // Add click listeners to all gallery items
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.style.cursor = 'pointer'; // Make them look clickable

            // Add a subtle hover effect if desired, or rely on CSS
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                const title = item.querySelector('h3');
                const desc = item.querySelector('p');

                if (img) {
                    certModalImg.src = img.src;
                } else {
                    // Fallback for placeholders without real images
                    const placeholderSpan = item.querySelector('.gallery-image span');
                    if (placeholderSpan) {
                        // Empty src will show alt text or broken image icon. 
                        // For this MVP, we just use empty src if no image.
                        certModalImg.src = '';
                        certModalImg.alt = placeholderSpan.textContent;
                    }
                }

                if (title) certModalTitle.textContent = title.textContent;
                if (desc) certModalDesc.textContent = desc.textContent;

                certModal.classList.add('active');
                certModal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden'; // Stop background scrolling
            });
        });

        // Close functions
        const closeCertModal = () => {
            certModal.classList.remove('active');
            certModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // Restore scrolling

            // Clear image after fade Out animation completes (300ms)
            setTimeout(() => {
                certModalImg.src = '';
                certModalImg.alt = 'Certificate View';
            }, 300);
        };

        if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
        if (certModalOverlay) certModalOverlay.addEventListener('click', closeCertModal);

        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && certModal.classList.contains('active')) {
                closeCertModal();
            }
        });
    }

});

/* ===================================
   Testimonial Marquee Logic
   =================================== */
function initTestimonialMarquee({ containerSelector, reviews }) {
    const marqueeContainer = document.querySelector(containerSelector);
    if (!marqueeContainer || !reviews || reviews.length === 0) return;

    marqueeContainer.innerHTML = '';

    // Function to generate a single card HTML
    const createCardHTML = (review) => {
        const starsHtml = Array.from({ length: 5 }, (_, i) =>
            `<span class="star ${i < review.rating ? 'filled' : ''}">★</span>`
        ).join('');

        const initial = review.author.charAt(0).toUpperCase();

        return `
            <article class="testimonial-card-mq google-review">
                <div class="google-review__header">
                    <div class="google-review__user">
                        <div class="google-review__avatar" style="background-color: ${review.color || '#4285F4'}">
                            ${review.profilePic ? `<img src="${review.profilePic}" alt="${review.author}">` : initial}
                        </div>
                        <div class="google-review__info">
                            <h4 class="google-review__name">${review.author}</h4>
                            <div class="google-review__meta">
                                <div class="google-review__stars">${starsHtml}</div>
                                <span class="google-review__time">${review.time}</span>
                            </div>
                        </div>
                    </div>
                    <div class="google-review__g-logo">
                        <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c3.11 0 5.72-1.01 7.64-2.74l-3.57-2.77c-1.02.68-2.33 1.09-4.07 1.09-3.14 0-5.81-2.12-6.75-4.96H1.53v2.87C3.43 20.36 7.42 23 12 23z" fill="#34A853"/>
                            <path d="M5.25 13.62c-.24-.68-.38-1.41-.38-2.12s.14-1.44.38-2.12V6.51H1.53c-.8 1.6-1.26 3.4-1.26 5.37s.46 3.77 1.26 5.37l3.72-2.89z" fill="#FBBC05"/>
                            <path d="M12 4.67c1.69 0 3.2.58 4.41 1.72l3.3-3.3C17.71 1.08 15.11 0 12 0 7.42 0 3.43 2.64 1.53 6.51l3.72 2.89c.94-2.84 3.61-4.96 6.75-4.96z" fill="#EA4335"/>
                        </svg>
                    </div>
                </div>
                <p class="google-review__text">${review.text}</p>
            </article>
        `;
    };

    // 1. Create First Track and fill it
    const track1 = document.createElement('div');
    track1.className = 'testimonial-marquee__track';

    reviews.forEach((review) => {
        track1.insertAdjacentHTML('beforeend', createCardHTML(review));
    });

    marqueeContainer.appendChild(track1);

    // 2. Create Second Track (Clone for infinite loop)
    const track2 = document.createElement('div');
    track2.className = 'testimonial-marquee__track';
    track2.setAttribute('aria-hidden', 'true'); // Hide from screen readers so they don't read duplicates

    reviews.forEach((review) => {
        track2.insertAdjacentHTML('beforeend', createCardHTML(review));
    });

    marqueeContainer.appendChild(track2);
}

// Initialize on page load with data
document.addEventListener('DOMContentLoaded', () => {
    const reviewsData = [
        {
            text: "My child really enjoys the karate classes. The coach Neeraj is very patient, skilled, and dedicated. My child has become more disciplined and active.",
            author: "Udaya Kumar",
            time: "3 months ago",
            rating: 5,
            color: "#4285F4"
        },
        {
            text: "My son has been attending the karate classes for the past 6+ months and really he has good improvement and interest in it. All thanks to Sensei Neeraj.",
            author: "Paulson Vincent",
            time: "3 months ago",
            rating: 5,
            color: "#34A853"
        },
        {
            text: "The karate training are excellent. Neeraj is a dedicated instructor. My kids have improved a lot and looking more active now. Thanks Neeraj.",
            author: "Prem Kumar",
            time: "3 months ago",
            rating: 5,
            color: "#FBBC05"
        },
        {
            text: "We are very happy with the karate class. My kid loves coming every week and is learning so much. The coach gives personal attention and motivates the children.",
            author: "Lokesh Lokesh",
            time: "3 months ago",
            rating: 5,
            color: "#EA4335"
        },
        {
            text: "The Karate classes under Trainer Neeraj are a must-try. It's an investment in your child's physical health, mental focus, and character development.",
            author: "Mamatha Teja",
            time: "3 months ago",
            rating: 5,
            color: "#673AB7"
        },
        {
            text: "The training quality is very good, and the coach Neeraj maintains discipline while keeping the kids motivated. I can see great improvement.",
            author: "Eshitha Eshwarilr",
            time: "3 months ago",
            rating: 5,
            color: "#3F51B5"
        },
        {
            text: "Very good instructor, well structured and disciplined, my kids are learning a lot here. Very thankful to Neeraj sir.",
            author: "Vincent Vasanth Kumar",
            time: "3 months ago",
            rating: 5,
            color: "#009688"
        },
        {
            text: "Very good coaching by the master Neeraj, really grateful for kids to learn defending techniques and good fitness.",
            author: "Chaithra Chaithra",
            time: "3 months ago",
            rating: 5,
            color: "#795548"
        },
        {
            text: "Nice coaching provided by the Karate master. Exceptionally disciplined and professional environment for learning.",
            author: "Syed Musthaffa",
            time: "3 months ago",
            rating: 5,
            color: "#607D8B"
        },
        {
            text: "Very good service and exceptional training. The attention to detail in teaching traditional Shito-Ryu is impressive.",
            author: "Jajnaseni Behera",
            time: "2 months ago",
            rating: 5,
            color: "#E91E63"
        }
    ];

    initTestimonialMarquee({
        containerSelector: '#my-testimonials',
        reviews: reviewsData
    });

    /* ===================================
       Special Offer Popup Logic
       =================================== */
    const offerPopup = document.getElementById('offer-popup');
    const offerClose = document.querySelector('.offer-popup-close');
    const claimBtn = document.querySelector('.claim-offer-btn');
    const offerOverlay = document.querySelector('.offer-popup-overlay');

    if (offerPopup) {
        // Show popup after 5 seconds delay (after loading screen)
        setTimeout(() => {
            // Check if already closed in this session (optional)
            if (!sessionStorage.getItem('offerClosed')) {
                offerPopup.classList.remove('hidden');
                // Allow a tiny delay for the 'hidden' removal to register
                setTimeout(() => {
                    offerPopup.classList.add('active');
                }, 10);
            }
        }, 5000);

        const closeOffer = () => {
            offerPopup.classList.remove('active');
            sessionStorage.setItem('offerClosed', 'true');
            setTimeout(() => {
                offerPopup.classList.add('hidden');
            }, 500);
        };

        if (offerClose) offerClose.addEventListener('click', closeOffer);
        if (offerOverlay) offerOverlay.addEventListener('click', closeOffer);
        if (claimBtn) claimBtn.addEventListener('click', () => {
            closeOffer();
            // Smoothly scroll to contact section (already handled by link href="#contact")
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && offerPopup.classList.contains('active')) {
                closeOffer();
            }
        });
    }
});
