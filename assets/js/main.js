function initPageAnimations() {

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Detect mobile screen
    const mm = gsap.matchMedia();

    mm.add("(max-width: 767px)", () => {

        // Mobile animation settings
        gsap.defaults({
            overwrite: "auto"
        });

    });

    // Desktop / mobile animation helper
    function getAnimationDirection(desktopX = 0, desktopY = 35) {
        const isMobile = window.matchMedia("(max-width: 767px)").matches;

        return {
            x: isMobile ? 0 : desktopX,
            y: isMobile ? 30 : desktopY
        };
    }


    // =================================
    // NAVBAR
    // =================================

    const header = document.querySelector(".site-header");

    if (header) {
        window.addEventListener("scroll", function () {
            header.classList.toggle("scrolled", window.scrollY > 30);
        }, {
            passive: true
        });
    }

    if (document.querySelector(".navbar-brand")) {
        gsap.from(".navbar-brand", {
            y: -20,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    }

    if (document.querySelector(".navbar-nav > .nav-item")) {
        gsap.from(".navbar-nav > .nav-item", {
            y: -15,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.08,
            delay: 0.2,
            ease: "power3.out"
        });
    }


    // =================================
    // HERO SECTION
    // =================================

    const heroTimeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    if (document.querySelector(".hero-label")) {

        heroTimeline
            .from(".hero-label", {
                y: 25,
                autoAlpha: 0,
                duration: 0.7
            })
            .from(".hero-title", {
                y: 45,
                autoAlpha: 0,
                duration: 1
            }, "-=0.4")
            .from(".hero-description", {
                y: 25,
                autoAlpha: 0,
                duration: 0.8
            }, "-=0.5")
            .from(".hero-buttons .btn", {
                y: 20,
                autoAlpha: 0,
                stagger: 0.15,
                duration: 0.7
            }, "-=0.4")
            .from(".hero-specializations", {
                y: 20,
                autoAlpha: 0,
                duration: 0.7
            }, "-=0.3")
            .from(".hero-image-bg", {
                scale: 0.85,
                autoAlpha: 0,
                duration: 1
            }, "-=1.1")
            .from(".hero-doctor-image", {
                y: 40,
                autoAlpha: 0,
                duration: 1
            }, "-=0.8");

        if (document.querySelector(".hero-floating-card")) {

            const isMobile = window.matchMedia("(max-width: 767px)").matches;

            heroTimeline.from(".hero-floating-card", {
                x: isMobile ? 0 : -30,
                y: isMobile ? 20 : 0,
                autoAlpha: 0,
                duration: 0.8
            }, "-=0.4");
        }
    }


    // Hero decoration
    if (document.querySelector(".hero-image-decoration")) {
        gsap.to(".hero-image-decoration", {
            y: -12,
            rotation: 15,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }


    // =================================
    // REUSABLE SCROLL REVEAL
    // =================================

    function reveal(target, trigger, options = {}) {

        const elements = gsap.utils.toArray(target);

        if (!elements.length) return;

        const {
            x: desktopX = 0,
            y: desktopY = 35,
            ...animationOptions
        } = options;

        const isMobile = window.matchMedia("(max-width: 767px)").matches;

        const initialX = isMobile ? 0 : desktopX;
        const initialY = isMobile ? 30 : desktopY;

        gsap.set(elements, {
            autoAlpha: 0,
            x: initialX,
            y: initialY
        });

        gsap.to(elements, {
            scrollTrigger: {
                trigger: trigger,
                start: "top 85%",
                once: true
            },

            autoAlpha: 1,
            x: 0,
            y: 0,

            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",

            ...animationOptions
        });
    }


    // =================================
    // ABOUT SECTION
    // =================================

    reveal(".about-image-wrapper", ".about-section", {
        x: -60,
        y: 0,
        duration: 1
    });

    reveal(".about-content > *", ".about-content", {
        y: 30,
        stagger: 0.15
    });

    reveal(".about-highlight-card", ".about-highlights", {
        y: 25,
        stagger: 0.2,
        duration: 0.7
    });


    // =================================
    // CLINICAL CASES
    // =================================

    reveal(".clinical-case-card", ".clinical-case-grid", {
        y: 45,
        stagger: 0.15
    });

    reveal(".portfolio-view-all", ".portfolio-view-all", {
        y: 25,
        stagger: 0
    });


    // =================================
    // DOCTOR PROFILE
    // =================================

    reveal(".profile-image-wrapper", ".profile-intro", {
        x: -50,
        y: 0,
        duration: 1.1
    });

    reveal(".profile-content > *", ".profile-content", {
        y: 25,
        stagger: 0.12
    });

    reveal(".expertise-card", ".expertise-grid", {
        y: 35,
        stagger: 0.1,
        duration: 0.7
    });

    reveal(".credential-item", ".credentials-strip", {
        y: 20,
        stagger: 0.12,
        duration: 0.7
    });


    // =================================
    // TREATMENTS
    // =================================

    reveal(".treatments-header > *", ".treatments-section", {
        y: 30,
        stagger: 0.15
    });

    reveal(".treatment-card", ".treatments-grid", {
        y: 45,
        stagger: 0.15,
        duration: 0.9
    });

    reveal(".treatments-bottom", ".treatments-bottom", {
        y: 30,
        stagger: 0
    });


    // =================================
    // TRAINING
    // =================================

    reveal(".training-card", ".training-section", {
        y: 45,
        stagger: 0.15,
        duration: 0.9
    });


    // =================================
    // CLINICAL NOTES
    // =================================

    reveal(".notes-header > *", ".notes-section", {
        y: 30,
        stagger: 0.15
    });

    reveal(".note-card", ".notes-grid", {
        y: 40,
        stagger: 0.15,
        duration: 0.9
    });

    reveal(".notes-bottom", ".notes-bottom", {
        y: 25,
        stagger: 0
    });


    // =================================
    // HOSPITALS
    // =================================

    reveal(".hospitals-header > *", ".hospitals-section", {
        y: 30,
        stagger: 0.15
    });

    reveal(".hospital-card", ".hospitals-grid", {
        y: 40,
        stagger: 0.12,
        duration: 0.85
    });

    reveal(".hospital-bottom", ".hospital-bottom", {
        y: 20,
        stagger: 0
    });


    // =================================
    // PUBLICATIONS
    // =================================

    reveal(".publications-header > *", ".publications-section", {
        y: 30,
        stagger: 0.15
    });

    reveal(".academic-profile", ".academic-profile", {
        y: 35,
        stagger: 0
    });

    reveal(".publication-source-card", ".publication-sources", {
        y: 35,
        stagger: 0.15
    });

    reveal(".publications-footer", ".publications-footer", {
        y: 20,
        stagger: 0
    });


    // =================================
    // CONTACT
    // =================================

    reveal(".contact-header > *", ".contact-section", {
        y: 30,
        stagger: 0.15
    });

    reveal(".contact-info", ".contact-layout", {
        x: -40,
        y: 0,
        stagger: 0
    });

    reveal(".contact-form-wrapper", ".contact-layout", {
        x: 40,
        y: 0,
        stagger: 0
    });


    // =================================
    // FOOTER
    // =================================

    reveal(".footer-brand-column > *", ".site-footer", {
        y: 25,
        stagger: 0.12
    });

    reveal(".footer-links-column, .footer-contact-column", ".footer-main", {
        y: 30,
        stagger: 0.15
    });

    reveal(".footer-bottom-content", ".footer-bottom", {
        y: 15,
        stagger: 0
    });


    // Refresh ScrollTrigger
    ScrollTrigger.refresh();
}


// =================================
// INITIALIZE WHEN DOM IS READY
// =================================

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPageAnimations);
} else {
    initPageAnimations();
}


// =================================
// REFRESH AFTER ALL ASSETS LOAD
// =================================

window.addEventListener("load", function () {
    ScrollTrigger.refresh();
});