/* ==========================================================================
   Ahmed Matter — Core Multi-Page Engine v2.0
   Handles: Theme & Language Memory, Navbar, PWA Install, Offline Banner,
            Typewriter, Counters, Case Study Modal, Services Modal, Forms, Quotes
   ========================================================================== */

(function () {
    const body = document.body;

    // 1. AOS Init
    if (typeof AOS !== "undefined") {
        AOS.init({ duration: 850, once: true, offset: 50 });
    }

    // 2. Unified Theme Management (Single Source of Truth)
    const themeBtn = document.getElementById("theme-toggle");
    function syncDarkMatterThemeExtras(theme) {
        const isLight = theme === "light";
        const heroPortrait = document.getElementById("hero-portrait");
        if (heroPortrait) {
            const next = isLight ? heroPortrait.getAttribute("data-src-light")
                                 : heroPortrait.getAttribute("data-src-dark");
            if (next && heroPortrait.getAttribute("src") !== next) heroPortrait.setAttribute("src", next);
        }
        const pColor = isLight ? "#8D99AE" : "#F8F32B";
        const tcMeta = document.querySelector('meta[name="theme-color"]');
        if (tcMeta) tcMeta.setAttribute("content", isLight ? "#FFFFFF" : "#2B2D42");
        if (window.pJSDom && window.pJSDom.length > 0) {
            try {
                const pJS = window.pJSDom[0].pJS;
                pJS.particles.color.value = pColor;
                pJS.particles.line_linked.color = pColor;
                pJS.particles.line_linked.color_rgb_line = null;
                pJS.fn.particlesRefresh();
            } catch (e) {}
        }
    }
    function applyTheme(theme) {
        body.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        if (themeBtn) {
            themeBtn.innerHTML = theme === "light"
                ? '<i class="fas fa-sun"></i>'
                : '<i class="fas fa-moon"></i>';
        }
        syncDarkMatterThemeExtras(theme);
    }
    const savedTheme = localStorage.getItem("theme") || "dark";
    applyTheme(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(next);
        });
    }

    // 3. Unified Bilingual Management (Respects Page Default if no saved preference)
    const langBtn = document.getElementById("lang-toggle");
    const navLinks = document.querySelector(".nav-links");
    function applyLang(lang) {
        body.setAttribute("lang", lang);
        document.documentElement.setAttribute("lang", lang);
        document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        const titleEn = document.documentElement.getAttribute("data-title-en");
        const titleAr = document.documentElement.getAttribute("data-title-ar");
        if (titleEn && titleAr) document.title = lang === "ar" ? titleAr : titleEn;
        localStorage.setItem("lang", lang);
        if (langBtn) {
            langBtn.textContent = lang === "ar" ? "EN" : "ع";
            langBtn.setAttribute("lang", lang === "ar" ? "en" : "ar");
            const switchLabel = lang === "ar" ? "Switch to English" : "التبديل إلى العربية";
            langBtn.setAttribute("title", switchLabel);
            langBtn.setAttribute("aria-label", switchLabel);
        }
        document.querySelectorAll("[data-ph-en]").forEach(function (el) {
            const ph = lang === "ar" ? el.getAttribute("data-ph-ar") : el.getAttribute("data-ph-en");
            if (ph) el.setAttribute("placeholder", ph);
        });
        document.querySelectorAll(".footer-link-icons a[data-label-en]").forEach(function (a) {
            const label = lang === "ar" ? a.getAttribute("data-label-ar") : a.getAttribute("data-label-en");
            if (label) { a.setAttribute("title", label); a.setAttribute("aria-label", label); }
        });
        if (typeof window.renderQuote === "function") window.renderQuote();
        window.dispatchEvent(new CustomEvent("matter:langchange", { detail: { lang } }));
    }

    const pageDefaultLang = body.getAttribute("data-default-lang") || "en";
    const initialLang = localStorage.getItem("lang") || pageDefaultLang;
    applyLang(initialLang);

    if (langBtn) {
        langBtn.addEventListener("click", () => {
            const next = body.getAttribute("lang") === "en" ? "ar" : "en";
            applyLang(next);
            if (navLinks) navLinks.classList.remove("active");
        });
    }

   // 4. Mobile Menu Toggle (With Icon Switch & Outside-Click Close)
    const menuBtn = document.querySelector(".menu-btn");
    if (menuBtn && navLinks) {
        const setMenuState = (open) => {
            navLinks.classList.toggle("active", open);
            menuBtn.innerHTML = open
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
            menuBtn.setAttribute("aria-expanded", String(open));
        };

        menuBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            setMenuState(!navLinks.classList.contains("active"));
        });

        navLinks.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => setMenuState(false));
        });

        document.addEventListener("click", (e) => {
            if (navLinks.classList.contains("active") && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
                setMenuState(false);
            }
        });
    }

    // 5. Typewriter Effect (Home Page)
    const typewriterEl = document.getElementById("typewriter");
    if (typewriterEl) {
        const textsEn = ["Data Analyst", "Business Intelligence Specialist", "Specialising in dashboards and reports"];
        const textsAr = ["محلل بيانات", "متخصص ذكاء أعمال", "متخصص لوحات معلومات وتقارير"];
        let count = 0, idx = 0;
        // Restart the line from the beginning when the language changes
        window.addEventListener("matter:langchange", function () { count = 0; idx = 0; });
        (function type() {
            const lang = body.getAttribute("lang") || "en";
            const arr = lang === "ar" ? textsAr : textsEn;
            if (count >= arr.length) count = 0;
            const current = arr[count];
            const slice = current.slice(0, ++idx);
            typewriterEl.textContent = slice;
            if (slice.length === current.length) {
                count++;
                idx = 0;
                setTimeout(type, 1900);
            } else {
                setTimeout(type, 90);
            }
        })();
    }

    // 6. Scroll Progress & Back to Top
    const scrollProgress = document.getElementById("scroll-progress");
    const backToTopBtn = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollProgress && height > 0) {
            scrollProgress.style.width = ((scrollTop / height) * 100) + "%";
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle("show", scrollTop > 420);
        }
    });
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // 7. Animated Number Counters
    // The final value is already printed in the HTML, so the numbers stay correct
    // even if JavaScript or the observer never runs. Animation only replays them.
    (function initCounters() {
        const counters = document.querySelectorAll(".counter");
        if (!counters.length) return;

        const animate = (c) => {
            if (c.dataset.counted === "1") return;
            c.dataset.counted = "1";
            const target = parseFloat(c.getAttribute("data-target")) || 0;
            const dec = parseInt(c.getAttribute("data-decimals") || "0", 10);
            const write = (v) => { c.textContent = dec ? v.toFixed(dec) : String(Math.round(v)); };
            if (!window.requestAnimationFrame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                write(target);
                return;
            }
            const dur = 1300;
            const t0 = performance.now();
            const step = (now) => {
                const p = Math.min(1, (now - t0) / dur);
                const eased = 1 - Math.pow(1 - p, 3);
                write(target * eased);
                if (p < 1) requestAnimationFrame(step); else write(target);
            };
            requestAnimationFrame(step);
        };

        const blocks = document.querySelectorAll(".about-metrics, .metric-card");
        const inView = (el) => {
            const r = el.getBoundingClientRect();
            const h = window.innerHeight || document.documentElement.clientHeight;
            return r.top < h * 0.92 && r.bottom > 0;
        };
        const check = () => {
            blocks.forEach(b => { if (inView(b)) b.querySelectorAll(".counter").forEach(animate); });
        };

        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver((entries) => {
                entries.forEach(e => {
                    if (e.isIntersecting) e.target.querySelectorAll(".counter").forEach(animate);
                });
            }, { threshold: 0.05, rootMargin: "0px 0px -5% 0px" });
            blocks.forEach(b => io.observe(b));
        }
        window.addEventListener("scroll", check, { passive: true });
        window.addEventListener("resize", check);
        window.addEventListener("load", check);
        document.addEventListener("visibilitychange", check);
        setTimeout(check, 600);
    })();

    // 8. Global Case Study Modal Controller (Exposed for projects.js too)
    const modal = document.getElementById("dashboard-modal");
    const modalContainer = document.getElementById("modal-iframe-container");
    const modalDownloadBtn = document.getElementById("modal-download-btn");
    const closeDashboardBtn = document.getElementById("close-dashboard-btn");

    window.openCaseStudyModal = function (cfg) {
        if (!modal || !modalContainer) return;

        if (cfg.images && cfg.images.length) {
            let html = '<div class="slider-container">';
            cfg.images.forEach((src, i) => {
                html += `<img src="${src.trim()}" class="slider-img ${i === 0 ? "active" : ""}" alt="Case Study Preview">`;
            });
            if (cfg.images.length > 1) {
                html += `
                    <button class="slider-nav slider-prev" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>
                    <button class="slider-nav slider-next" aria-label="Next"><i class="fas fa-chevron-right"></i></button>
                `;
            }
            html += "</div>";
            modalContainer.innerHTML = html;

            if (cfg.images.length > 1) {
                let curr = 0;
                const imgs = modalContainer.querySelectorAll(".slider-img");
                modalContainer.querySelector(".slider-next").addEventListener("click", () => {
                    imgs[curr].classList.remove("active");
                    curr = (curr + 1) % imgs.length;
                    imgs[curr].classList.add("active");
                });
                modalContainer.querySelector(".slider-prev").addEventListener("click", () => {
                    imgs[curr].classList.remove("active");
                    curr = (curr - 1 + imgs.length) % imgs.length;
                    imgs[curr].classList.add("active");
                });
            }
        } else if (cfg.embed) {
            modalContainer.innerHTML = `<iframe title="Interactive Dashboard" src="${cfg.embed}" allowfullscreen="true"></iframe>`;
        }

        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val || ""; };
        setTxt("modal-title-en", cfg.titleEn);
        setTxt("modal-title-ar", cfg.titleAr);
        setTxt("modal-prob-en", cfg.problemEn);
        setTxt("modal-prob-ar", cfg.problemAr);
        setTxt("modal-obj-en", cfg.objEn);
        setTxt("modal-obj-ar", cfg.objAr);
        setTxt("modal-data-en", cfg.dataEn);
        setTxt("modal-data-ar", cfg.dataAr);
        setTxt("modal-appr-en", cfg.approachEn);
        setTxt("modal-appr-ar", cfg.approachAr);
        setTxt("modal-ins-en", cfg.insightEn);
        setTxt("modal-ins-ar", cfg.insightAr);
        setTxt("modal-imp-en", cfg.impactEn);
        setTxt("modal-imp-ar", cfg.impactAr);

        if (modalDownloadBtn) {
            if (cfg.download) {
                modalDownloadBtn.href = cfg.download;
                modalDownloadBtn.setAttribute("download", "");
                modalDownloadBtn.style.display = "inline-flex";
            } else {
                modalDownloadBtn.style.display = "none";
                modalDownloadBtn.href = "#";
            }
        }

        modal.style.display = "block";
        modal.setAttribute("aria-hidden", "false");
        body.style.overflow = "hidden";
    };

    const closeDashboardModal = () => {
        if (!modal) return;
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
        if (modalContainer) modalContainer.innerHTML = "";
        body.style.overflow = "auto";
    };

    if (closeDashboardBtn) closeDashboardBtn.addEventListener("click", closeDashboardModal);
    window.addEventListener("click", (e) => { if (e.target === modal) closeDashboardModal(); });
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDashboardModal(); });

    // 9. Services Modal Logic
    const serviceModal = document.getElementById("service-modal");
    const closeServiceBtn = document.getElementById("close-service-btn");
    const requestServiceBtn = document.getElementById("request-service-btn");
    document.querySelectorAll(".clickable-service").forEach(card => {
        card.addEventListener("click", () => {
            if (!serviceModal) return;
            const lang = body.getAttribute("lang") || "en";
            const t = document.getElementById("serv-modal-title");
            const d = document.getElementById("serv-modal-desc");
            if (t) t.textContent = card.getAttribute(`data-title-${lang}`);
            if (d) d.textContent = card.getAttribute(`data-desc-${lang}`);
            serviceModal.style.display = "block";
            body.style.overflow = "hidden";
        });
    });
    const closeServ = () => { if (serviceModal) { serviceModal.style.display = "none"; body.style.overflow = "auto"; } };
    if (closeServiceBtn) closeServiceBtn.addEventListener("click", closeServ);
    if (requestServiceBtn) requestServiceBtn.addEventListener("click", closeServ);
    window.addEventListener("click", (e) => { if (e.target === serviceModal) closeServ(); });

    // 10. Feedback Slider
    const fSlides = document.querySelectorAll(".f-slide");
    const fDots = document.querySelectorAll(".f-dot");
    const fPrev = document.querySelector(".f-prev");
    const fNext = document.querySelector(".f-next");
    if (fSlides.length) {
        let idx = 0;
        const show = (i) => {
            fSlides.forEach(s => s.classList.remove("active"));
            fDots.forEach(d => d.classList.remove("active"));
            fSlides[i].classList.add("active");
            if (fDots[i]) fDots[i].classList.add("active");
        };
        if (fNext) fNext.addEventListener("click", () => { idx = (idx + 1) % fSlides.length; show(idx); });
        if (fPrev) fPrev.addEventListener("click", () => { idx = (idx - 1 + fSlides.length) % fSlides.length; show(idx); });
        fDots.forEach(d => {
            const go = () => { idx = parseInt(d.getAttribute("data-index"), 10); show(idx); };
            d.addEventListener("click", go);
            d.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
        });
    }

    // 11. Certificates Issuer Filter (About Page)
    const certFilterBtns = document.querySelectorAll(".cert-filter-btn");
    const certCards = document.querySelectorAll(".cert-card[data-issuer]");
    if (certFilterBtns.length && certCards.length) {
        certFilterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                certFilterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                const val = btn.getAttribute("data-filter");
                certCards.forEach(card => {
                    const issuer = card.getAttribute("data-issuer");
                    card.style.display = (val === "all" || issuer === val) ? "flex" : "none";
                });
            });
        });
    }

    // 12. Contact Form -> WhatsApp handoff (no backend needed)
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const lang = body.getAttribute("lang") || "en";
            const status = document.getElementById("contact-status");
            const name = (contactForm.querySelector('[name="name"]').value || "").trim();
            const email = (contactForm.querySelector('[name="email"]').value || "").trim();
            const message = (contactForm.querySelector('[name="message"]').value || "").trim();
            const head = lang === "ar" ? "رسالة من الموقع" : "Message from the website";
            const lines = [
                head,
                (lang === "ar" ? "الاسم: " : "Name: ") + name,
                email ? ((lang === "ar" ? "الإيميل: " : "Email: ") + email) : "",
                "",
                message
            ].filter(Boolean);
            const url = "https://wa.me/201146349905?text=" + encodeURIComponent(lines.join("\n"));
            window.open(url, "_blank", "noopener");
            if (status) {
                status.style.display = "block";
                status.style.color = "#22c55e";
                status.textContent = lang === "ar"
                    ? "اتفتحت رسالة واتساب جاهزة — ابعتها من هناك."
                    : "WhatsApp is open with your message ready to send.";
                setTimeout(() => { status.style.display = "none"; }, 7000);
            }
        });
    }

    // 13. Floating Data Quotes Widget
    const quotesData = [
        {
            en: { text: "Without data, you're just another person with an opinion.", author: "- W. Edwards Deming", label: "Real-world Value:", example: "Data shows exactly which product caused the decline, replacing guesswork with facts." },
            ar: { text: "بدون بيانات، أنت مجرد شخص آخر لديه رأي.", author: "- إدواردز ديمينج", label: "مثال واقعي:", example: "البيانات توضح بدقة المنتج الذي تسبب في التراجع، مما يستبدل التخمين بالحقائق." }
        },
        {
            en: { text: "Data is the new oil. It’s valuable, but if unrefined it cannot really be used.", author: "- Clive Humby", label: "Real-world Value:", example: "Raw data is meaningless until cleaned (ETL) and turned into an interactive dashboard." },
            ar: { text: "البيانات هي النفط الجديد. قيمة جداً، ولكن إذا لم يتم تكريرها فلا يمكن استخدامها.", author: "- كلايف همبي", label: "مثال واقعي:", example: "البيانات الخام ليس لها معنى حتى يتم تنظيفها (ETL) وتحويلها للوحة تحكم." }
        },
        {
            en: { text: "The greatest value of a picture is when it forces us to notice what we never expected to see.", author: "- John Tukey", label: "Real-world Value:", example: "A well-designed chart reveals hidden trends like sudden churn spikes on weekends." },
            ar: { text: "القيمة العظمى لتصوير البيانات هي عندما يجبرنا على ملاحظة ما لم نتوقع رؤيته.", author: "- جون توكي", label: "مثال واقعي:", example: "الرسم البياني يكشف اتجاهات خفية كزيادة تسرب العملاء فجأة في العطلات." }
        }
    ];
    let qIdx = 0, qTimer = null, qActive = false;
    const quotePopup = document.getElementById("quote-popup");
    const toggleQuoteBtn = document.getElementById("toggle-quote-btn");
    const closeQuoteBtn = document.getElementById("close-quote-btn");

    window.renderQuote = function () {
        if (!quotePopup) return;
        const lang = body.getAttribute("lang") || "en";
        const q = quotesData[qIdx][lang];
        document.getElementById("popup-text").textContent = `"${q.text}"`;
        document.getElementById("popup-author").textContent = q.author;
        document.getElementById("popup-label").textContent = q.label;
        document.getElementById("popup-example-text").textContent = q.example;
    };

    if (toggleQuoteBtn && quotePopup) {
        toggleQuoteBtn.classList.add("muted");
        closeQuoteBtn.addEventListener("click", () => quotePopup.classList.remove("show"));
        toggleQuoteBtn.addEventListener("click", () => {
            qActive = !qActive;
            if (qActive) {
                toggleQuoteBtn.classList.remove("muted");
                window.renderQuote();
                quotePopup.classList.add("show");
                qTimer = setInterval(() => {
                    qIdx = (qIdx + 1) % quotesData.length;
                    window.renderQuote();
                    quotePopup.classList.add("show");
                }, 11000);
            } else {
                toggleQuoteBtn.classList.add("muted");
                quotePopup.classList.remove("show");
                clearInterval(qTimer);
            }
        });
    }

    // 14. Particles.js Subtle Background
    if (document.getElementById("particles-js") && typeof particlesJS !== "undefined") {
        particlesJS("particles-js", {
            particles: {
                number: { value: 40, density: { enable: true, value_area: 900 } },
                color: { value: (body.getAttribute("data-theme") === "light" ? "#8D99AE" : "#F8F32B") },
                shape: { type: "circle" },
                opacity: { value: 0.28 },
                size: { value: 3, random: true },
                line_linked: { enable: true, distance: 150, color: (body.getAttribute("data-theme") === "light" ? "#8D99AE" : "#F8F32B"), opacity: 0.14, width: 1.1 },
                move: { enable: true, speed: 1.3, random: true, out_mode: "out" }
            },
            interactivity: {
                detect_on: "canvas",
                events: { onhover: { enable: true, mode: "grab" }, resize: true },
                modes: { grab: { distance: 160, line_linked: { opacity: 0.45 } } }
            },
            retina_detect: true
        });
    }

    // 15. PWA Service Worker, Install Button & Offline Banner
    if ("serviceWorker" in navigator) {
        const hadController = !!navigator.serviceWorker.controller;
        let reloading = false;
        navigator.serviceWorker.addEventListener("controllerchange", () => {
            if (!hadController || reloading) return;
            reloading = true;
            window.location.reload();
        });
        window.addEventListener("load", () => {
            navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
                .then((reg) => reg.update())
                .catch(() => {});
        });
    }

    let deferredPrompt = null;
    const installBtn = document.getElementById("pwa-install-btn");
    window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (installBtn) installBtn.style.display = "inline-flex";
    });
    if (installBtn) {
        installBtn.addEventListener("click", async () => {
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            await deferredPrompt.userChoice;
            deferredPrompt = null;
            installBtn.style.display = "none";
        });
    }

    const offlineBanner = document.getElementById("offline-banner");
    function updateOnlineStatus() {
        if (offlineBanner) offlineBanner.classList.toggle("show", !navigator.onLine);
    }
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);
    updateOnlineStatus();
})();
