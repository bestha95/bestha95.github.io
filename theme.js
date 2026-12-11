/* =========================================================
   UNIVERSAL 3-MODE THEME SWITCHER
   Themes: "observatory" (Current) | "dark" | "light" (White)
========================================================= */
(function () {
  const STORAGE_KEY = "manjunath-site-theme";
  const VALID_THEMES = ["observatory", "dark", "light"];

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

    document.querySelectorAll(".theme-switcher .theme-btn").forEach((btn) => {
      const isActive = btn.dataset.theme === safeTheme;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  // Apply immediately before paint to prevent theme flash
  applyTheme(getSavedTheme());

  function mountThemeSwitcher() {
    if (!document.body || document.querySelector(".theme-switcher")) return;

    const current = document.documentElement.getAttribute("data-theme") || "observatory";
    const switcher = document.createElement("div");
    switcher.className = "theme-switcher";
    switcher.setAttribute("role", "group");
    switcher.setAttribute("aria-label", "Color theme selector");

    const options = [
      {
        id: "observatory",
        label: "Current",
        title: "Current Observatory Theme",
        icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z"/></svg>'
      },
      {
        id: "dark",
        label: "Dark",
        title: "Solid Dark Theme",
        icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      },
      {
        id: "light",
        label: "White",
        title: "White Light Theme",
        icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      }
    ];

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-btn" + (opt.id === current ? " active" : "");
      btn.dataset.theme = opt.id;
      btn.title = opt.title;
      btn.setAttribute("aria-label", opt.title);
      btn.setAttribute("aria-pressed", String(opt.id === current));
      btn.innerHTML = `${opt.icon}<span>${opt.label}</span>`;
      btn.addEventListener("click", () => applyTheme(opt.id));
      switcher.appendChild(btn);
    });

    document.body.appendChild(switcher);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountThemeSwitcher);
  } else {
    mountThemeSwitcher();
  }
})();
