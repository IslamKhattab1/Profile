/* ==========================================================================
   Dynamic Projects Renderer, Category Filters & Live Search
   Used on index.html (featured subset) and projects.html (full library).
   Data lives in assets/data/projects-data.js
   ========================================================================== */
(function () {
    const grid = document.getElementById("projects-grid");
    if (!grid || !window.PROJECTS_DATA) return;

    const isFeaturedOnly = grid.getAttribute("data-featured-only") === "true";
    const filtersWrap = document.getElementById("projects-filters");
    const searchInput = document.getElementById("projects-search");
    const countEl = document.getElementById("projects-count");
    const categories = window.PROJECT_CATEGORIES || [{ id: "all", en: "All Projects", ar: "كل المشاريع" }];

    let activeFilter = "all";
    let searchTerm = "";

    const lang = () => document.body.getAttribute("lang") || "en";

    function categoryLabel(cat) {
        return lang() === "ar" ? cat.ar : cat.en;
    }

    function renderFilters() {
        if (!filtersWrap) return;
        filtersWrap.innerHTML = categories.map(c =>
            `<button class="filter-btn ${c.id === activeFilter ? "active" : ""}" data-filter="${c.id}">${categoryLabel(c)}</button>`
        ).join("");
        filtersWrap.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                activeFilter = btn.getAttribute("data-filter");
                renderFilters();
                renderProjects();
            });
        });
    }

    function haystack(p) {
        return [
            p.titleEn, p.titleAr, p.shortEn, p.shortAr, p.problemEn, p.problemAr,
            p.objEn, p.objAr, p.dataEn, p.dataAr, p.approachEn, p.approachAr,
            p.insightEn, p.insightAr, p.impactEn, p.impactAr,
            (p.tags || []).join(" "), (p.categories || []).join(" ")
        ].join(" ").toLowerCase();
    }

    function renderProjects() {
        const l = lang();
        let list = isFeaturedOnly
            ? window.PROJECTS_DATA.filter(p => p.featured)
            : window.PROJECTS_DATA.slice();

        if (!isFeaturedOnly) {
            if (activeFilter !== "all") {
                list = list.filter(p => (p.categories || []).includes(activeFilter));
            }
            if (searchTerm.trim()) {
                const q = searchTerm.trim().toLowerCase();
                list = list.filter(p => haystack(p).includes(q));
            }
        }

        if (countEl) {
            countEl.innerHTML = l === "ar"
                ? `عرض <strong>${list.length}</strong> من أصل ${window.PROJECTS_DATA.length} دراسة حالة`
                : `Showing <strong>${list.length}</strong> of ${window.PROJECTS_DATA.length} case studies`;
        }

        if (!list.length) {
            grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted);">
                ${l === "ar" ? "لا توجد مشاريع مطابقة للبحث أو الفلتر الحالي." : "No projects match your current filter or search."}
            </div>`;
            return;
        }

        grid.innerHTML = list.map((p, i) => {
            const viewBtn = `<button class="open-dashboard-btn" data-project-id="${p.id}">
                        <i class="fas fa-images"></i>
                        <span class="lang-en">View Case Study</span><span class="lang-ar">دراسة الحالة</span>
                   </button>`;
            // First row loads immediately; the rest lazy-load as they approach the viewport.
            const loadingMode = i < 3 ? "eager" : "lazy";
            return `
                <article class="project-card">
                    <div class="card-img">
                        <img src="${p.img}" alt="${l === "ar" ? p.titleAr : p.titleEn}" loading="${loadingMode}" decoding="async" fetchpriority="${i === 0 ? "high" : "auto"}">
                        ${viewBtn}
                    </div>
                    <div class="project-info">
                        <h3>${l === "ar" ? p.titleAr : p.titleEn}</h3>
                        <p>${l === "ar" ? p.shortAr : p.shortEn}</p>
                        <div class="tags-wrap">
                            ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        // A card must never stay a blank box: if an image fails, show its title instead.
        grid.querySelectorAll(".card-img img").forEach(img => {
            const fail = () => {
                const box = img.parentElement;
                if (!box || box.classList.contains("card-img--fallback")) return;
                img.style.display = "none";
                box.classList.add("card-img--fallback");
                box.setAttribute("data-fallback", img.alt || "");
            };
            if (img.complete && img.naturalWidth === 0) { fail(); return; }
            img.addEventListener("error", fail);
        });

        grid.querySelectorAll(".open-dashboard-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const proj = window.PROJECTS_DATA.find(x => x.id === btn.getAttribute("data-project-id"));
                if (proj && typeof window.openCaseStudyModal === "function") {
                    window.openCaseStudyModal(proj);
                }
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchTerm = e.target.value;
            renderProjects();
        });
        searchInput.placeholder = lang() === "ar"
            ? "ابحث في المشاريع أو الأدوات أو المؤشرات..."
            : "Search projects, tools, KPIs...";
    }

    window.addEventListener("matter:langchange", () => {
        renderFilters();
        if (searchInput) {
            searchInput.placeholder = lang() === "ar"
                ? "ابحث في المشاريع أو الأدوات أو المؤشرات..."
                : "Search projects, tools, KPIs...";
        }
        renderProjects();
    });

    renderFilters();
    renderProjects();
})();
