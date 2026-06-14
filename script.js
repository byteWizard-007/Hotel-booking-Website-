/**
 * LuxeStay Real-Time Client-Side Presentation Core Engine
 * Handcrafted Framework-Free Application Execution Strategy
 */

document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initStickyNavbar();
    initScrollAnimations();
    initBackToTop();
    initFAQAccordion();
    initTestimonialCarousel();
    initLightboxGallery();
    initCountUpMetrics();
    initContactValidation();
});

/* ==========================================================================
   GLOBAL INTERACTION INFRASTRUCTURE
   ========================================================================== */

function initPreloader() {
    const loader = document.getElementById("preloader");
    if (loader) {
        window.addEventListener("load", () => {
            loader.style.opacity = "0";
            setTimeout(() => loader.style.display = "none", 500);
        });
    }
}

function initStickyNavbar() {
    const nav = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }
    });
}

function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            btn.classList.add("visible");
        } else {
            btn.classList.remove("visible");
        }
    });
    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ==========================================================================
   ANIMATION & PERFORMANCE PARADIGMS
   ========================================================================== */

function initScrollAnimations() {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    elements.forEach(el => observer.observe(el));

    // Parallax Hero Effect Animation Hook
    const parallaxBg = document.querySelector(".hero-parallax-bg");
    if (parallaxBg) {
        window.addEventListener("scroll", () => {
            let offset = window.pageYOffset;
            parallaxBg.style.transform = `translateY(${offset * 0.4}px)`;
        });
    }
}

function initCountUpMetrics() {
    const metrics = document.querySelectorAll(".counter-number");
    if (metrics.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute("data-target"));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    metrics.forEach(m => observer.observe(m));
}

function animateCounter(element, targetValue) {
    let current = 0;
    const duration = 2000; 
    const stepTime = Math.abs(Math.floor(duration / targetValue));
    const timer = setInterval(() => {
        current += Math.ceil(targetValue / 50);
        if (current >= targetValue) {
            element.textContent = targetValue.toLocaleString() + "+";
            clearInterval(timer);
        } else {
            element.textContent = current.toLocaleString() + "+";
        }
    }, stepTime > 20 ? stepTime : 20);
}

/* ==========================================================================
   COMPONENT PATTERNS & BEHAVIORS
   ========================================================================== */

function initFAQAccordion() {
    const headers = document.querySelectorAll(".accordion-header-trigger");
    headers.forEach(header => {
        header.addEventListener("click", () => {
            const panel = header.nextElementSibling;
            const openIcon = header.querySelector(".icon-toggle");
            if (panel.style.maxHeight && panel.style.maxHeight !== "0px") {
                panel.style.maxHeight = "0px";
                if(openIcon) openIcon.textContent = "+";
            } else {
                document.querySelectorAll(".accordion-panel-content").forEach(p => p.style.maxHeight = "0px");
                document.querySelectorAll(".icon-toggle").forEach(i => i.textContent = "+");
                panel.style.maxHeight = panel.scrollHeight + "px";
                if(openIcon) openIcon.textContent = "-";
            }
        });
    });
}

function initTestimonialCarousel() {
    const slides = document.querySelectorAll(".testimonial-slide");
    if (slides.length === 0) return;
    let index = 0;

    setInterval(() => {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, 5000);
}

function initLightboxGallery() {
    const items = document.querySelectorAll("[data-lightbox]");
    const overlay = document.getElementById("lightboxOverlay");
    const container = document.getElementById("lightboxImage");
    const closeBtn = document.getElementById("lightboxClose");

    if (!overlay || !container) return;

    items.forEach(item => {
        item.addEventListener("click", () => {
            const imgSrc = item.getAttribute("src") || item.querySelector("img").getAttribute("src");
            container.setAttribute("src", imgSrc);
            overlay.style.display = "flex";
        });
    });

    closeBtn.addEventListener("click", () => {
        overlay.style.display = "none";
    });

    overlay.addEventListener("click", (e) => {
        if(e.target === overlay) overlay.style.display = "none";
    });
}

/* ==========================================================================
   TRANSACTIONAL COMPLIANCE AND VALIDATION ASYNC HOOKS
   ========================================================================== */

function initContactValidation() {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        const inputs = contactForm.querySelectorAll("input[required], textarea[required]");
        inputs.forEach(input => {
            const errorElement = input.nextElementSibling;
            if (!input.value.trim()) {
                isValid = false;
                if (errorElement && errorElement.classList.contains("validation-error-msg")) {
                    errorElement.style.display = "block";
                }
                input.style.borderColor = "#C0392B";
            } else {
                if (errorElement && errorElement.classList.contains("validation-error-msg")) {
                    errorElement.style.display = "none";
                }
                input.style.borderColor = "rgba(0,0,0,0.1)";
            }
        });

        if (isValid) {
            alert("Thank you. Your message has been successfully transmitted to LuxeStay Concierge Desk.");
            contactForm.reset();
        }
    });
}