/* =========================================================
   UNIVERSAL THEME SYNC (NAV-CONNECTED) & SMOOTH SCROLLING
   Themes: "observatory" (Current) | "dark" | "light" (White)
========================================================= */
(function () {
  const STORAGE_KEY = "manjunath-site-theme";
  const VALID_THEMES = ["observatory", "dark", "light"];

  const THEME_OPTIONS = [
    {
      id: "observatory",
      label: "Current",
      title: "Current Observatory Theme",
      icon: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z"/></svg>'
    },
    {
      id: "dark",
      label: "Dark",
      title: "Solid Dark Theme",
      icon: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    },
    {
      id: "light",
      label: "White",
      title: "White Light Theme",
      icon: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
    }
  ];

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return VALID_THEMES.includes(saved) ? saved : "observatory";
    } catch (_) {
      return "observatory";
    }
  }

  function applyTheme(theme) {
    const safeTheme = VALID_THEMES.includes(theme) ? theme : "observatory";
    document.documentElement.setAttribute("data-theme", safeTheme);
    try {
      localStorage.setItem(STORAGE_KEY, safeTheme);
    } catch (_) {}

    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      const isActive = btn.dataset.themeChoice === safeTheme;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  // Apply immediately before paint so page transitions never flash
  applyTheme(getSavedTheme());

  // Sync automatically across all open tabs and browser Back/Forward cache
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      applyTheme(e.newValue);
    }
  });

  window.addEventListener("pageshow", () => {
    applyTheme(getSavedTheme());
  });

  /* ---------------------------------------------------------
     1. CONNECT THEME BUTTONS INTO EVERY PAGE'S <nav> BAR
  --------------------------------------------------------- */
  function mountNavThemeButtons() {
    const nav = document.querySelector("nav");
    if (!nav || nav.querySelector(".nav-theme-group")) return;

    const current = document.documentElement.getAttribute("data-theme") || "observatory";

    // A. Inline segmented theme toggle inside the universal <nav> bar
    const divider = document.createElement("span");
    divider.className = "nav-theme-sep";
    divider.setAttribute("aria-hidden", "true");

    const group = document.createElement("div");
    group.className = "nav-theme-group";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Page theme");

    THEME_OPTIONS.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-theme-btn" + (opt.id === current ? " active" : "");
      btn.dataset.themeChoice = opt.id;
      btn.title = opt.title;
      btn.setAttribute("aria-label", opt.title);
      btn.setAttribute("aria-pressed", String(opt.id === current));
      btn.innerHTML = `${opt.icon}<span>${opt.label}</span>`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        applyTheme(opt.id);
      });
      group.appendChild(btn);
    });

    nav.appendChild(divider);
    nav.appendChild(group);

    // B. Also include theme options inside the "More" dropdown menu on every page
    const moreMenu = nav.querySelector(".nav-dropdown.more-menu .dropdown-content");
    if (moreMenu && !moreMenu.querySelector(".dropdown-theme-row")) {
      const sep = document.createElement("div");
      sep.className = "dropdown-divider";

      const label = document.createElement("span");
      label.className = "dropdown-label";
      label.textContent = "Theme";

      const row = document.createElement("div");
      row.className = "dropdown-theme-row";

      THEME_OPTIONS.forEach((opt) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "dropdown-theme-btn" + (opt.id === current ? " active" : "");
        chip.dataset.themeChoice = opt.id;
        chip.textContent = opt.label;
        chip.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          applyTheme(opt.id);
        });
        row.appendChild(chip);
      });

      moreMenu.appendChild(sep);
      moreMenu.appendChild(label);
      moreMenu.appendChild(row);
    }
  }

  /* ---------------------------------------------------------
     2. UNIVERSAL SMOOTH IN-PAGE SCROLLING (ALL PAGES)
        - Smooth eased anchor jumps (#section) on every page
        - One-section-at-a-time glide on Home (body.home-page)
        - Gentle interpolated wheel glide on subpages
  --------------------------------------------------------- */
  function initUniversalSmoothScroll() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isHome = document.body.classList.contains("home-page");

    let rafId = null;
    let isAnimating = false;
    let lockUntil = 0;

    function getMaxScroll() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function getNavClearance() {
      const nav = document.querySelector("nav");
      if (!nav) return 88;
      const rect = nav.getBoundingClientRect();
      return Math.max(76, Math.round(rect.height + 28));
    }

    function getElementTargetY(el) {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const absTop = rect.top + window.scrollY;
      const clearance = getNavClearance();
      const availH = window.innerHeight - clearance;
      let target;

      if (isHome && rect.height < availH) {
        target = absTop - clearance - (availH - rect.height) / 2;
      } else {
        target = absTop - clearance;
      }
      return Math.round(Math.max(0, Math.min(getMaxScroll(), target)));
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animateScrollTo(targetY, durationMs) {
      const startY = window.scrollY;
      const clampedTarget = Math.max(0, Math.min(getMaxScroll(), targetY));
      const distance = clampedTarget - startY;

      if (Math.abs(distance) < 2) return;
      if (reducedMotion) {
        window.scrollTo(0, clampedTarget);
        return;
      }
      if (rafId) cancelAnimationFrame(rafId);

      isAnimating = true;
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeInOutCubic(progress);

        window.scrollTo({
          top: startY + distance * eased,
          behavior: "instant"
        });

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          rafId = null;
          isAnimating = false;
          lockUntil = performance.now() + 260;
        }
      }

      rafId = requestAnimationFrame(step);
    }

    // Smooth in-page anchor navigation on ALL pages (#about, #adc-tmt, #journals, etc.)
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      if (history.pushState) {
        history.pushState(null, "", hash);
      }
      animateScrollTo(hash === "#top" ? 0 : getElementTargetY(target), isHome ? 1100 : 900);
    });

    // Home page: one-section-at-a-time desktop scroll transition
    if (isHome) {
      function getHomeStops() {
        const aboutEl = document.getElementById("about");
        const researchEl = document.getElementById("research-interests");
        const maxY = getMaxScroll();
        const raw = [0];
        if (aboutEl) raw.push(getElementTargetY(aboutEl));
        if (researchEl) raw.push(getElementTargetY(researchEl));
        if (maxY - raw[raw.length - 1] > 80) raw.push(Math.round(maxY));
        return raw.filter((y, i) => i === 0 || Math.abs(y - raw[i - 1]) > 40);
      }

      function stepHomeSection(dir) {
        const stops = getHomeStops();
        if (stops.length < 2) return;
        const currentY = window.scrollY;
        let nearest = 0;
        let minDist = Infinity;
        stops.forEach((y, i) => {
          const d = Math.abs(y - currentY);
          if (d < minDist) {
            minDist = d;
            nearest = i;
          }
        });
        const next = Math.max(0, Math.min(stops.length - 1, nearest + dir));
        if (next !== nearest) animateScrollTo(stops[next], 1100);
      }

      window.addEventListener("wheel", (e) => {
        if (window.innerWidth <= 768 || e.ctrlKey || e.metaKey) return;
        if (e.target.closest(".ai-drawer, .dropdown-content")) return;
        if (Math.abs(e.deltaY) < 6) return;

        e.preventDefault();
        if (isAnimating || performance.now() < lockUntil) return;
        stepHomeSection(e.deltaY > 0 ? 1 : -1);
      }, { passive: false });

      window.addEventListener("keydown", (e) => {
        if (window.innerWidth <= 768) return;
        if (e.target.closest("input, textarea, .ai-drawer")) return;
        if (e.key === "PageDown" || e.key === "ArrowDown") {
          e.preventDefault();
          if (!isAnimating && performance.now() >= lockUntil) stepHomeSection(1);
        } else if (e.key === "PageUp" || e.key === "ArrowUp") {
          e.preventDefault();
          if (!isAnimating && performance.now() >= lockUntil) stepHomeSection(-1);
        }
      });
    } else if (!reducedMotion) {
      // Subpages: continuous gentle smooth wheel glide (no forced section snapping)
      let wheelTargetY = window.scrollY;
      let wheelRaf = null;

      function runSubpageWheel() {
        const currentY = window.scrollY;
        const diff = wheelTargetY - currentY;
        if (Math.abs(diff) < 0.6) {
          window.scrollTo({ top: wheelTargetY, behavior: "instant" });
          wheelRaf = null;
          return;
        }
        window.scrollTo({ top: currentY + diff * 0.16, behavior: "instant" });
        wheelRaf = requestAnimationFrame(runSubpageWheel);
      }

      window.addEventListener("wheel", (e) => {
        if (window.innerWidth <= 768 || e.ctrlKey || e.metaKey) return;
        if (e.target.closest(".ai-drawer, .dropdown-content, .lightbox-overlay, pre, table")) return;
        if (isAnimating && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
          isAnimating = false;
        }

        e.preventDefault();
        if (!wheelRaf) wheelTargetY = window.scrollY;
        const delta = e.deltaMode === 1 ? e.deltaY * 36 : e.deltaY;
        wheelTargetY = Math.max(0, Math.min(getMaxScroll(), wheelTargetY + delta * 0.9));
        if (!wheelRaf) wheelRaf = requestAnimationFrame(runSubpageWheel);
      }, { passive: false });

      // Cancel wheel interpolation immediately if user drags scrollbar or touches
      window.addEventListener("mousedown", () => {
        if (wheelRaf) {
          cancelAnimationFrame(wheelRaf);
          wheelRaf = null;
        }
      });
    }
  }

  function onReady() {
    mountNavThemeButtons();
    initUniversalSmoothScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }
})();
