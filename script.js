document.addEventListener("DOMContentLoaded", () => {
    // 1. Minimal Curtain Preloader (runs on Home page)
    const preloader = document.getElementById("preloader");
    const preloaderLine = document.getElementById("preloader-line");

    if (preloader && preloaderLine) {
        requestAnimationFrame(() => {
            preloaderLine.classList.add("expand");
        });

        setTimeout(() => {
            preloader.classList.add("curtain-up");
        }, 700);
    }

    // 2. Theme Toggle (Deep Espresso <-> Warm Paper, persisted across pages)
    const themeBtn = document.getElementById("theme-toggle");
    const themeLabel = document.getElementById("theme-label");

    function syncThemeLabel() {
        const isLight = document.body.classList.contains("light-theme");
        if (themeLabel) {
            themeLabel.textContent = isLight ? "Dark" : "Light";
        }
    }

    syncThemeLabel();

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const isLight = !document.body.classList.contains("light-theme");
            document.body.classList.toggle("light-theme", isLight);
            localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
            syncThemeLabel();
        });
    }

    // 3. Scroll Reveal Animations
    const revealTargets = document.querySelectorAll(".reveal");
    if (revealTargets.length > 0) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.05 }
        );
        revealTargets.forEach((el) => revealObserver.observe(el));
    }

    // 4. Multi-page Active Capsule Dock Highlight
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".dock-link[href]").forEach((link) => {
        const target = link.getAttribute("href");
        if (target === currentFile) {
            link.classList.add("active");
        }
    });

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
