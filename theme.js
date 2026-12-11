/* =========================================================
   UNIVERSAL MOON / NO-MOON THEME SYNC (ALL PAGES)
========================================================= */
(function () {
  const STORAGE_KEY = "manjunath-theme-mode";

  const MOON_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  const NO_MOON_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path><line x1="3" y1="3" x2="21" y2="21"></line></svg>';

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return "light";
  }

  function applyTheme(mode) {
    const isDark = mode === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch (_) {}

    document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
      btn.innerHTML = isDark ? NO_MOON_ICON : MOON_ICON;
      btn.title = isDark ? "Switch to White Theme" : "Switch to Dark Theme";
      btn.setAttribute("aria-pressed", String(isDark));
    });
  }

  // Apply immediately before page paint so there is no flash
  applyTheme(getSavedTheme());

  // Sync automatically across all open tabs and Back/Forward navigation
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY && (e.newValue === "dark" || e.newValue === "light")) {
      applyTheme(e.newValue);
    }
  });

  window.addEventListener("pageshow", () => {
    applyTheme(getSavedTheme());
  });

  function mountNavControls() {
    const nav = document.querySelector("nav");
    if (!nav) return;

    // Inject Moon / No-Moon button into <nav> if not already present
    let btn = nav.querySelector(".theme-toggle-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-toggle-btn";
      btn.setAttribute("aria-label", "Toggle dark and white theme");
      nav.appendChild(btn);
    }

    if (!btn.dataset.themeBound) {
      btn.dataset.themeBound = "true";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    applyTheme(getSavedTheme());

    // Adapt nav pill color when scrolling past the header on subpages
    if (!document.body.classList.contains("home-page")) {
      const header = document.querySelector("header");
      if (!header) return;
      const onScroll = () => {
        nav.classList.toggle("on-white", window.scrollY > header.offsetHeight - 70);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountNavControls);
  } else {
    mountNavControls();
  }
})();


(function initVisitCounter() {
  const footer = document.querySelector("footer");
  if (!footer) return;

  // Only increment once per browser session so refreshes don't inflate the count
  const alreadyCounted = sessionStorage.getItem("mb-site-counted");
  const endpoint = alreadyCounted
    ? "https://api.counterapi.dev/v1/bestha95-github-io/visits"
    : "https://api.counterapi.dev/v1/bestha95-github-io/visits/up";

  fetch(endpoint)
    .then((res) => res.json())
    .then((data) => {
      if (typeof data.count !== "number") return;
      sessionStorage.setItem("mb-site-counted", "1");
      const span = document.createElement("span");
      span.style.marginLeft = "8px";
      span.textContent = `· Visits: ${data.count.toLocaleString()}`;
      const p = footer.querySelector("p") || footer;
      p.appendChild(span);
    })
    .catch(() => {});
})();
