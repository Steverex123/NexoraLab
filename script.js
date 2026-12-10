// =========================
// MOBILE MENU
// =========================

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = document.querySelectorAll(".mobile-nav-link");

if (menuToggle && mobileMenu) {

    // Open / close menu
    menuToggle.addEventListener("click", (event) => {
        event.stopPropagation();

        menuToggle.classList.toggle("active");
        mobileMenu.classList.toggle("open");
    });


    // Close menu when a link is clicked
    mobileLinks.forEach((link) => {

        link.addEventListener("click", () => {
            menuToggle.classList.remove("active");
            mobileMenu.classList.remove("open");
        });

    });


    // Close menu when clicking outside
    document.addEventListener("click", (event) => {

        if (
            !mobileMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            menuToggle.classList.remove("active");
            mobileMenu.classList.remove("open");
        }

    });

}


// =========================
 // SHARED OUR TEAM NAVIGATION
 // =========================
(function addTeamNavigationEverywhere() {
    const desktopNav = document.querySelector(".desktop-nav");
    const mobileNav = document.querySelector(".mobile-nav");
    const footerLinks = document.querySelector(".footer-links");

    if (desktopNav && !desktopNav.querySelector(".team-nav-link")) {
        const link = document.createElement("a");
        link.href = "/#team";
        link.className = "nav-link team-nav-link";
        link.textContent = "Our Team";
        const services = desktopNav.querySelector('a[href*="#services"]');
        if (services) services.insertAdjacentElement("afterend", link);
        else desktopNav.appendChild(link);
    }

    if (mobileNav && !mobileNav.querySelector(".team-nav-link")) {
        const link = document.createElement("a");
        link.href = "/#team";
        link.className = "mobile-nav-link team-nav-link";
        link.textContent = "Our Team";
        const services = mobileNav.querySelector('a[href*="#services"]');
        if (services) services.insertAdjacentElement("afterend", link);
        else mobileNav.appendChild(link);
    }

    if (footerLinks && !footerLinks.querySelector(".team-footer-link")) {
        const link = document.createElement("a");
        link.href = "/#team";
        link.className = "team-footer-link";
        link.textContent = "Our Team";
        const services = footerLinks.querySelector('a[href*="#services"]');
        if (services) services.insertAdjacentElement("afterend", link);
        else footerLinks.appendChild(link);
    }
})();

// =========================
// ACTIVE NAVIGATION LINK
// =========================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    const isHome = path === "/" || path === "/index.html";
    const isBlog = path === "/blog" || path.indexOf("/blog/") === 0;

    const desktop = document.querySelectorAll(".desktop-nav .nav-link");
    const mobile = document.querySelectorAll(".mobile-nav .mobile-nav-link");

    let activeSection = "home";

    if (isBlog) {
        // Keep Blog highlighted on the blog index and every individual article.
        activeSection = "blog";
    } else if (isHome) {
        const pageSections = document.querySelectorAll("#home, #about, #services, #ceo, #team, #contact");
        const activationLine = 170;
        let found = false;

        pageSections.forEach(function (section) {
            const position = section.getBoundingClientRect();
            if (position.top <= activationLine) {
                activeSection = section.id;
                found = true;
            }
        });

        // At the very bottom, keep Contact active even if its section is short.
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            activeSection = "contact";
        }

        if (!found && window.scrollY < 10) activeSection = "home";
    } else {
        activeSection = "services";
    }

    function linkSection(link) {
        const href = link.getAttribute("href") || "";
        if (href === "/blog/" || href === "/blog") return "blog";
        if (href === "/" || href === "../" || href === "/index.html") return "home";
        const hashPosition = href.indexOf("#");
        if (hashPosition !== -1) return href.slice(hashPosition + 1);
        return null;
    }

    function applyActiveState(links) {
        links.forEach(function (link) {
            const selected = linkSection(link) === activeSection;
            link.classList.toggle("active", selected);
            if (selected) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    applyActiveState(desktop);
    applyActiveState(mobile);
}

let activeNavigationFrame = null;

function scheduleActiveNavigationUpdate() {
    if (activeNavigationFrame !== null) {
        window.cancelAnimationFrame(activeNavigationFrame);
    }
    activeNavigationFrame = window.requestAnimationFrame(function () {
        activeNavigationFrame = null;
        updateActiveLink();
    });
}

window.addEventListener("scroll", scheduleActiveNavigationUpdate, { passive: true });
window.addEventListener("resize", scheduleActiveNavigationUpdate);
window.addEventListener("hashchange", scheduleActiveNavigationUpdate);
window.addEventListener("load", updateActiveLink);
document.addEventListener("DOMContentLoaded", updateActiveLink);
updateActiveLink();


 // =========================
 // HEADER + SCROLL PROGRESS
// =========================

const header = document.querySelector(".header");
const progressBar = document.querySelector(".scroll-progress");

function handleScroll() {

    const scrollTop = window.scrollY;


    // Header background
    if (header) {

        if (scrollTop > 10) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }


    // Scroll progress
    if (progressBar) {

        const documentHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const scrollPercentage =
            documentHeight > 0
                ? (scrollTop / documentHeight) * 100
                : 0;

        progressBar.style.width = `${scrollPercentage}%`;

    }

}

window.addEventListener("scroll", handleScroll);

handleScroll();

// Reveal selected content as it enters view without hiding content when
// JavaScript, IntersectionObserver, or reduced-motion settings prevent it.
const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!window.gsap) {
    console.warn("GSAP did not load; button and About-panel motion is unavailable.");
} else if (!prefersReducedMotion) {
    const gsapButtons = document.querySelectorAll(
        ".header-cta, .mobile-cta, .hero-primary, .hero-secondary, " +
        ".about-link, .ceo-primary, .contact-submit, .footer-email-form button"
    );

    gsapButtons.forEach((button) => {
        const arrow = button.querySelector("span");
        const animateIn = () => {
            window.gsap.to(button, {
                y: -3,
                scale: 1.02,
                duration: 0.22,
                ease: "power2.out",
                overwrite: "auto"
            });

            if (arrow) {
                window.gsap.to(arrow, {
                    x: 4,
                    duration: 0.22,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            }
        };
        const animateOut = () => {
            window.gsap.to(button, {
                y: 0,
                scale: 1,
                duration: 0.28,
                ease: "power2.out",
                overwrite: "auto"
            });

            if (arrow) {
                window.gsap.to(arrow, {
                    x: 0,
                    duration: 0.24,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            }
        };

        button.addEventListener("pointerenter", (event) => {
            if (event.pointerType !== "touch") animateIn();
        });
        button.addEventListener("pointerleave", animateOut);
        button.addEventListener("focus", animateIn);
        button.addEventListener("blur", animateOut);
    });

    const aboutVisual = document.querySelector(".about-visual");
    if (aboutVisual) {
        const pillars = aboutVisual.querySelectorAll(".about-pillar");
        aboutVisual.addEventListener("pointerenter", (event) => {
            if (event.pointerType === "touch") return;
            window.gsap.to(pillars, {
                y: -4,
                stagger: 0.06,
                duration: 0.25,
                ease: "power2.out",
                overwrite: "auto"
            });
        });
        aboutVisual.addEventListener("pointerleave", () => {
            window.gsap.to(pillars, {
                y: 0,
                stagger: 0.035,
                duration: 0.28,
                ease: "power2.out",
                overwrite: "auto"
            });
        });
    }
}

const revealObserver = "IntersectionObserver" in window && !prefersReducedMotion
    ? new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" })
    : null;

function observeRevealTargets(targets) {
    if (!revealObserver) return;

    targets.forEach((target) => {
        target.classList.add("reveal-on-scroll");
        revealObserver.observe(target);
    });
}

observeRevealTargets(document.querySelectorAll(
    ".about-process > *, .service-panel.active .service-card, .ceo-copy, " +
    ".ceo-portrait-wrap, .team-card, .contact-intro, .contact-form-wrapper, " +
    ".location-copy, .location-map"
));


// =========================
// SERVICE TABS
// =========================

const serviceTabs = document.querySelectorAll(".service-tab");
const servicePanels = document.querySelectorAll(".service-panel");

serviceTabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        const target = tab.dataset.service;


        // Remove active state from tabs
        serviceTabs.forEach((item) => {

            item.classList.remove("active");
            item.setAttribute("aria-selected", "false");

        });


        // Hide all panels
        servicePanels.forEach((panel) => {
            panel.classList.remove("active");
        });


        // Activate clicked tab
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");


        // Show matching panel
        const targetPanel = document.querySelector(
            `.service-panel[data-panel="${target}"]`
        );

        if (targetPanel) {
            targetPanel.classList.add("active");
            observeRevealTargets(targetPanel.querySelectorAll(".service-card"));
        }

    });

});

// =========================
// CLEAN SECTION NAVIGATION
// Keep section scrolling without leaving #fragments in the URL.
// Also supports links arriving from dedicated service pages.
// =========================

document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute("href");
    if (!hash || hash === "#") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
});

function cleanIncomingSectionHash() {
    if (!window.location.hash) return;

    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const target = document.getElementById(targetId);
    if (!target) return;

    target.scrollIntoView({ behavior: "auto", block: "start" });
    window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
    );
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", cleanIncomingSectionHash, { once: true });
} else {
    cleanIncomingSectionHash();
}

