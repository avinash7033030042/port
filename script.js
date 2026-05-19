document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu a");
    const sections = document.querySelectorAll("main section[id], footer[id]");
    const revealItems = document.querySelectorAll(".reveal");
    const backToTopBtn = document.querySelector(".back-to-top");
    const scrollProgressBar = document.querySelector(".scroll-progress");
    const themeToggle = document.getElementById("themeToggle");
    const copyButtons = document.querySelectorAll("[data-copy]");
    const toast = document.querySelector(".toast");

    // =============== Navigation Toggle ===============
    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (!navMenu || !navToggle) {
                return;
            }

            navMenu.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });

    // =============== Active Link Indicator ===============
    const setActiveLink = () => {
        let currentSection = null;

        for (let index = sections.length - 1; index >= 0; index -= 1) {
            const section = sections[index];
            const bounds = section.getBoundingClientRect();

            if (bounds.top <= 180 && bounds.bottom >= 180) {
                currentSection = section;
                break;
            }
        }

        navLinks.forEach((link) => {
            const isActive = currentSection && link.getAttribute("href") === `#${currentSection.id}`;
            link.classList.toggle("is-active", Boolean(isActive));
        });
    };

    // =============== Scroll Progress Bar ===============
    const updateScrollProgress = () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        if (scrollProgressBar) {
            scrollProgressBar.style.width = scrolled + "%";
        }
    };

    // =============== Back to Top Button ===============
    const toggleBackToTop = () => {
        if (window.scrollY > 300) {
            backToTopBtn?.classList.add("show");
        } else {
            backToTopBtn?.classList.remove("show");
        }
    };

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // =============== Copy Contact Details ===============
    let toastTimer = null;

    const showToast = (message) => {
        if (!toast) {
            return;
        }

        toast.textContent = message;
        toast.classList.add("show");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => {
            toast.classList.remove("show");
        }, 1800);
    };

    const copyText = async (text) => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
    };

    copyButtons.forEach((button) => {
        button.addEventListener("click", async () => {
            const text = button.dataset.copy;

            try {
                await copyText(text);
                showToast("Email copied");
            } catch (error) {
                showToast("Copy failed");
            }
        });
    });

    // =============== Theme Toggle ===============
    const initTheme = () => {
        const savedTheme = localStorage.getItem("theme") || "dark";
        document.documentElement.classList.toggle("light-mode", savedTheme === "light");
        updateThemeIcon(savedTheme);
    };

    const updateThemeIcon = (theme) => {
        if (themeToggle) {
            const icon = themeToggle.querySelector("i");
            icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
        }
    };

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = localStorage.getItem("theme") || "dark";
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            
            document.documentElement.classList.toggle("light-mode", newTheme === "light");
            localStorage.setItem("theme", newTheme);
            updateThemeIcon(newTheme);
        });
    }

    // =============== Reveal Elements on Scroll ===============
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.16
    });

    revealItems.forEach((item) => revealObserver.observe(item));

    // =============== Scroll Event Listener ===============
    window.addEventListener("scroll", () => {
        setActiveLink();
        updateScrollProgress();
        toggleBackToTop();
    }, {
        passive: true
    });

    // Initialize
    setActiveLink();
    initTheme();
    updateScrollProgress();
});
