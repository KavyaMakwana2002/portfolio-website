// =========================================
// 1. Preloader Animation ("loading pachhi")
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const progressBar = document.getElementById("loader-bar");
    const progressText = document.getElementById("loader-percent");

    let progress = 0;
    const timer = setInterval(() => {
        progress += Math.floor(Math.random() * 14) + 8;
        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);
            if (progressBar) progressBar.style.width = "100%";
            if (progressText) progressText.textContent = "100%";

            setTimeout(() => {
                if (preloader) preloader.classList.add("hidden-loader");
            }, 220);
        } else {
            if (progressBar) progressBar.style.width = `${progress}%`;
            if (progressText) progressText.textContent = `${progress}%`;
        }
    }, 55);

    // =========================================
    // 2. Animated Starfield & Shooting Stars
    // =========================================
    const canvas = document.getElementById("starfield");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let stars = [];
        let shootingStars = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initStars();
        }

        function initStars() {
            const count = Math.min(130, Math.floor((canvas.width * canvas.height) / 11000));
            stars = Array.from({ length: count }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.4 + 0.3,
                alpha: Math.random() * 0.65 + 0.2,
                delta: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1)
            }));
        }

        function maybeSpawnShootingStar() {
            if (Math.random() < 0.012 && shootingStars.length < 2) {
                shootingStars.push({
                    x: Math.random() * canvas.width * 0.8,
                    y: Math.random() * canvas.height * 0.4,
                    len: Math.random() * 70 + 50,
                    speed: Math.random() * 6 + 6,
                    alpha: 0.9
                });
            }
        }

        function animateStars() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (const s of stars) {
                s.alpha += s.delta;
                if (s.alpha <= 0.15 || s.alpha >= 0.9) s.delta *= -1;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(226, 232, 240, ${s.alpha})`;
                ctx.fill();
            }

            maybeSpawnShootingStar();
            shootingStars = shootingStars.filter((st) => st.alpha > 0.02);
            for (const st of shootingStars) {
                ctx.beginPath();
                const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.45);
                grad.addColorStop(0, `rgba(52, 211, 153, ${st.alpha})`);
                grad.addColorStop(1, "rgba(52, 211, 153, 0)");
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.6;
                ctx.moveTo(st.x, st.y);
                ctx.lineTo(st.x - st.len, st.y - st.len * 0.45);
                ctx.stroke();

                st.x += st.speed;
                st.y += st.speed * 0.45;
                st.alpha -= 0.018;
            }

            requestAnimationFrame(animateStars);
        }

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();
        animateStars();
    }

    // =========================================
    // 3. Light / Dark Theme Toggle
    // =========================================
    const themeToggle = document.getElementById("theme-toggle");
    const sunIcon = document.getElementById("icon-sun");
    const moonIcon = document.getElementById("icon-moon");

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");
            const isLight = document.body.classList.contains("light-mode");
            if (sunIcon && moonIcon) {
                sunIcon.classList.toggle("hidden", isLight);
                moonIcon.classList.toggle("hidden", !isLight);
            }
        });
    }

    // =========================================
    // 4. Scroll Reveal & Dock Active State
    // =========================================
    const revealEls = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll("header[id], section[id]");
    const dockLinks = document.querySelectorAll(".dock-item[data-section]");

    const navObserver = new IntersectionObserver(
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
        { rootMargin: "-40% 0px -45% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));

    // =========================================
    // 5. Contact Form Feedback
    // =========================================
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            formStatus.classList.remove("hidden");
            contactForm.reset();
            setTimeout(() => {
                formStatus.classList.add("hidden");
            }, 4500);
        });
    }
});
