document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const REWARD_ROKOK_KEY = "read_rokok_complete";
    const REWARD_VAPE_KEY = "read_vape_complete";

    // Loading screen
    const loadingScreen = document.getElementById("loadingScreen");
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add("hidden");

            // Show welcome modal after loading screen finishes
            setTimeout(() => {
                const welcomeModal = document.getElementById("welcomeModal");
                if (welcomeModal) {
                    welcomeModal.classList.add("active");
                    body.style.overflow = "hidden";
                }
            }, 600); // delay to let loading screen properly fade out
        }, 2300);
    }

    // Mobile menu
    const mobileToggle = document.getElementById("mobileMenuToggle");
    const mobileOverlay = document.getElementById("mobileMenuOverlay");
    const closeMenu = document.getElementById("closeMenu");

    const hideMenu = () => {
        if (!mobileOverlay) {
            return;
        }
        mobileOverlay.classList.remove("active");
        body.style.overflow = "auto";
    };

    if (mobileToggle && mobileOverlay) {
        mobileToggle.addEventListener("click", () => {
            mobileOverlay.classList.add("active");
            body.style.overflow = "hidden";
        });
    }

    if (closeMenu) {
        closeMenu.addEventListener("click", hideMenu);
    }

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
        link.addEventListener("click", hideMenu);
    });

    if (mobileOverlay) {
        mobileOverlay.addEventListener("click", (event) => {
            if (event.target === mobileOverlay) {
                hideMenu();
            }
        });
    }

    // Counter animation
    const animateCounters = () => {
        const counters = document.querySelectorAll(".counter");
        counters.forEach((counter) => {
            const statCard = counter.closest(".stat-card");
            if (!statCard) {
                return;
            }

            const target = Number.parseFloat(statCard.dataset.count || "0");
            const duration = 1800;
            const startTime = performance.now();

            const tick = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                const current = target * progress;

                counter.textContent = Number.isInteger(target)
                    ? Math.floor(current).toString()
                    : current.toFixed(1);

                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    counter.textContent = Number.isInteger(target)
                        ? target.toString()
                        : target.toFixed(1);
                }
            };

            requestAnimationFrame(tick);
        });
    };

    const statsSection = document.querySelector(".statistics");
    if (statsSection) {
        const statsObserver = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(statsSection);
                }
            },
            { threshold: 0.35 }
        );

        statsObserver.observe(statsSection);
    }

    // Parallax hero image
    const heroImage = document.querySelector(".hero-image img");
    window.addEventListener("scroll", () => {
        if (!heroImage || window.innerWidth <= 768) {
            return;
        }

        const scrolled = window.scrollY;
        heroImage.style.transform = `translateY(${Math.min(scrolled * 0.16, 120)}px)`;
    });

    // Modal
    const vapeBtn = document.getElementById("vapeModalBtn");
    const vapeModal = document.getElementById("vapeModal");
    const closeVape = document.getElementById("closeVapeModal");

    const hideModal = () => {
        if (!vapeModal) {
            return;
        }
        vapeModal.classList.remove("active");
        body.style.overflow = "auto";
    };

    if (vapeBtn && vapeModal) {
        vapeBtn.addEventListener("click", () => {
            vapeModal.classList.add("active");
            body.style.overflow = "hidden";
        });
    }

    if (closeVape) {
        closeVape.addEventListener("click", hideModal);
    }

    if (vapeModal) {
        vapeModal.addEventListener("click", (event) => {
            if (event.target === vapeModal) {
                hideModal();
            }
        });
    }

    // Welcome Modal
    const welcomeModal = document.getElementById("welcomeModal");
    const closeWelcome = document.getElementById("closeWelcomeModal");
    const startReadingBtn = document.getElementById("startReadingBtn");

    const hideWelcomeModal = () => {
        if (!welcomeModal) {
            return;
        }
        welcomeModal.classList.remove("active");
        body.style.overflow = "auto";
    };

    if (closeWelcome) {
        closeWelcome.addEventListener("click", hideWelcomeModal);
    }

    if (startReadingBtn) {
        startReadingBtn.addEventListener("click", hideWelcomeModal);
    }

    if (welcomeModal) {
        welcomeModal.addEventListener("click", (event) => {
            if (event.target === welcomeModal) {
                hideWelcomeModal();
            }
        });
    }

    // Reward unlock status (read both pages)
    const rewardBtn = document.getElementById("rewardBtn");
    const rewardStatusText = document.getElementById("rewardStatusText");
    if (rewardBtn && rewardStatusText) {
        const readRokok = localStorage.getItem(REWARD_ROKOK_KEY) === "true";
        const readVape = localStorage.getItem(REWARD_VAPE_KEY) === "true";

        if (readRokok && readVape) {
            rewardBtn.classList.remove("reward-hidden");
            rewardStatusText.textContent = "Semua materi selesai dibaca. Reward sudah terbuka.";
        } else {
            const missingPages = [];
            if (!readRokok) {
                missingPages.push("Rokok");
            }
            if (!readVape) {
                missingPages.push("Vape");
            }
            rewardBtn.classList.add("reward-hidden");
            rewardStatusText.textContent = `Selesaikan bacaan: ${missingPages.join(" dan ")} (scroll sampai bawah) untuk membuka reward.`;
        }
    }

    // Active menu state while scrolling
    const sections = document.querySelectorAll("section[id], header[id]");
    const allNavLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

    const setActiveLink = () => {
        let currentId = "home";
        const marker = window.scrollY + 120;

        sections.forEach((section) => {
            const top = section.offsetTop;
            if (marker >= top) {
                currentId = section.id;
            }
        });

        allNavLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${currentId}`;
            link.classList.toggle("active", isActive);
        });
    };

    setActiveLink();
    window.addEventListener("scroll", setActiveLink);
});
