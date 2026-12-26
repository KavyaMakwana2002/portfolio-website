document.addEventListener("DOMContentLoaded", () => {
    // 1. Minimal Curtain Preloader
    const preloader = document.getElementById("preloader");
    const preloaderLine = document.getElementById("preloader-line");

    if (preloaderLine) {
        requestAnimationFrame(() => {
            preloaderLine.classList.add("expand");
        });
    }

    setTimeout(() => {
        if (preloader) {
            preloader.classList.add("curtain-up");
        }
    }, 750);

    // 2. Theme Toggle (Deep Espresso <-> Warm Paper)
    const themeBtn = document.getElementById("theme-toggle");
    const themeLabel = document.getElementById("theme-label");

    function applyTheme(isLight) {
        document.body.classList.toggle("light-theme", isLight);
        if (themeLabel) {
            themeLabel.textContent = isLight ? "Dark" : "Light";
        }
    }

    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") {
        applyTheme(true);
    }

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const isLight = !document.body.classList.contains("light-theme");
            applyTheme(isLight);
            localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
        });
    }

    // 3. Scroll Reveal Animations
    const revealTargets = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));

    // 4. Floating Capsule Dock Active Section Highlight
    const navSections = document.querySelectorAll("header[id], section[id]");
    const dockLinks = document.querySelectorAll(".dock-link[data-section]");

    const activeObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    dockLinks.forEach((link) => {
                        link.classList.toggle("active", link.dataset.section === id);
                    });
                }
            });
        },
        { rootMargin: "-38% 0px -48% 0px" }
    );
    navSections.forEach((sec) => activeObserver.observe(sec));

    // 5. Contact Form Feedback
    const form = document.getElementById("contact-form");
    const statusMsg = document.getElementById("form-status");
    if (form && statusMsg) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            statusMsg.classList.remove("hidden");
            form.reset();
            setTimeout(() => {
                statusMsg.classList.add("hidden");
            }, 5000);
        });
    }
});
