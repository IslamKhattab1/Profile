/* ==========================================================================
   Work library (all projects) and the client-side reviews slider.
   Data lives in assets/data/portfolio-data.js
   ========================================================================== */
(function () {
    const lang = () => document.body.getAttribute("lang") || "ar";

    /* ---------- Work library ---------- */
    const grid = document.getElementById("portfolio-grid");
    const filtersWrap = document.getElementById("portfolio-filters");
    const searchInput = document.getElementById("portfolio-search");
    const countEl = document.getElementById("portfolio-count");
    const data = window.PORTFOLIO_DATA || [];
    const filters = window.PORTFOLIO_FILTERS || [{ id: "all", en: "All work", ar: "كل الأعمال" }];
    let activeFilter = "all";
    let term = "";

    function matches(p) {
        if (activeFilter.startsWith("tool:")) return p.tool === activeFilter.slice(5);
        if (activeFilter.startsWith("sector:")) return p.sector === activeFilter.slice(7);
        return true;
    }

    function renderFilters() {
        if (!filtersWrap) return;
        filtersWrap.innerHTML = filters.map(f =>
            `<button class="filter-btn ${f.id === activeFilter ? "active" : ""}" data-filter="${f.id}">${lang() === "ar" ? f.ar : f.en}</button>`
        ).join("");
        filtersWrap.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                activeFilter = btn.getAttribute("data-filter");
                renderFilters();
                renderGrid();
            });
        });
    }

    function renderGrid() {
        if (!grid) return;
        const l = lang();
        let list = data.filter(matches);
        if (term.trim()) {
            const q = term.trim().toLowerCase();
            list = list.filter(p => [p.titleEn, p.titleAr, p.shortEn, p.shortAr, p.toolEn, p.sectorEn, p.sectorAr]
                .join(" ").toLowerCase().includes(q));
        }
        if (countEl) {
            countEl.innerHTML = l === "ar"
                ? `عرض <strong>${list.length}</strong> من أصل ${data.length} مشروعًا`
                : `Showing <strong>${list.length}</strong> of ${data.length} projects`;
        }
        if (!list.length) {
            grid.innerHTML = `<div class="pf-empty">${l === "ar" ? "لا توجد مشاريع مطابقة لهذا الفلتر." : "No projects match this filter."}</div>`;
            return;
        }
        grid.innerHTML = list.map((p, i) => `
            <article class="project-card">
                <div class="card-img">
                    <img src="${p.img}" alt="${l === "ar" ? p.titleAr : p.titleEn}" loading="${i < 12 ? "eager" : "lazy"}" decoding="async">
                    <button class="open-dashboard-btn" data-project="${p.id}">
                        <i class="fas fa-images"></i>
                        <span class="lang-en">Project details</span><span class="lang-ar">تفاصيل المشروع</span>
                    </button>
                </div>
                <div class="project-info">
                    <h3>${l === "ar" ? p.titleAr : p.titleEn}</h3>
                    <p>${l === "ar" ? p.shortAr : p.shortEn}</p>
                    <div class="tags-wrap">
                        <span class="tag">${l === "ar" ? p.toolAr : p.toolEn}</span>
                        <span class="tag">${l === "ar" ? p.sectorAr : p.sectorEn}</span>
                    </div>
                </div>
            </article>`).join("");

        grid.querySelectorAll(".open-dashboard-btn").forEach(btn => {
            btn.addEventListener("click", () => openProject(btn.getAttribute("data-project")));
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", e => { term = e.target.value; renderGrid(); });
        searchInput.placeholder = lang() === "ar"
            ? "ابحث في المشاريع أو الأدوات أو المؤشرات..."
            : "Search projects, tools, KPIs...";
    }

    /* ---------- Project modal ---------- */
    const modal = document.getElementById("portfolio-modal");
    function openProject(id) {
        const p = data.find(x => x.id === id);
        if (!p || !modal) return;
        const l = lang();
        modal.querySelector(".pf-modal-title").textContent = l === "ar" ? p.titleAr : p.titleEn;
        modal.querySelector(".pf-modal-meta").innerHTML =
            `<span class="tag">${l === "ar" ? p.toolAr : p.toolEn}</span><span class="tag">${l === "ar" ? p.sectorAr : p.sectorEn}</span>`;
        modal.querySelector(".pf-modal-summary").textContent = l === "ar" ? p.shortAr : p.shortEn;
        modal.querySelector(".pf-modal-gallery").innerHTML = p.images.map(im => `
            <figure class="pf-shot">
                <img src="${im.src}" alt="${l === "ar" ? im.capAr : im.capEn}" loading="lazy" decoding="async">
                <figcaption>${l === "ar" ? im.capAr : im.capEn}</figcaption>
            </figure>`).join("");
        modal.querySelector(".pf-modal-case").innerHTML = p.caseItems.map(c => `
            <div class="case-study-block">
                <h4>${l === "ar" ? c.lAr : c.lEn}</h4>
                <p>${l === "ar" ? c.vAr : c.vEn}</p>
            </div>`).join("");
        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        modal.querySelector(".pf-modal-body").scrollTop = 0;
    }
    function closeProject() {
        if (!modal) return;
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }
    if (modal) {
        modal.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", closeProject));
        modal.addEventListener("click", e => { if (e.target === modal) closeProject(); });
        document.addEventListener("keydown", e => { if (e.key === "Escape") closeProject(); });
    }

    /* ---------- Reviews slider ---------- */
    const track = document.getElementById("reviews-track");
    const reviews = window.PORTFOLIO_REVIEWS || [];
    let page = 0;
    function perPage() { return window.innerWidth < 640 ? 3 : (window.innerWidth < 1000 ? 6 : 9); }

    function renderReviews() {
        if (!track) return;
        const l = lang();
        const size = perPage();
        const pages = Math.max(1, Math.ceil(reviews.length / size));
        if (page >= pages) page = pages - 1;
        const slice = reviews.slice(page * size, page * size + size);
        track.innerHTML = slice.map(r => `
            <article class="testi-card">
                <div class="pf-review-head">
                    <img class="pf-avatar" src="${r.avatar}" alt="" loading="eager" decoding="async" width="38" height="38">
                    <div>
                        <div class="pf-review-name" dir="auto">${r.name}</div>
                        <div class="pf-stars" aria-label="${r.rating}">${"★".repeat(5)}</div>
                    </div>
                </div>
                <p class="pf-review-text" dir="auto">${r.text.replace(/</g, "&lt;")}</p>
            </article>`).join("");
        const counter = document.getElementById("reviews-count");
        if (counter) counter.textContent = (page + 1) + " / " + pages;
        const prev = document.getElementById("reviews-prev");
        const next = document.getElementById("reviews-next");
        if (prev) prev.disabled = page === 0;
        if (next) next.disabled = page >= pages - 1;
    }
    const prevBtn = document.getElementById("reviews-prev");
    const nextBtn = document.getElementById("reviews-next");
    if (prevBtn) prevBtn.addEventListener("click", () => { page--; renderReviews(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { page++; renderReviews(); });

    window.addEventListener("matter:langchange", () => {
        if (searchInput) {
            searchInput.placeholder = lang() === "ar"
                ? "ابحث في المشاريع أو الأدوات أو المؤشرات..."
                : "Search projects, tools, KPIs...";
        }
        renderFilters(); renderGrid(); renderReviews();
    });
    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(renderReviews, 200); });

    renderFilters();
    renderGrid();
    renderReviews();
})();
