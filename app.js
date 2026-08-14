(() => {
    "use strict";

    const root = document.documentElement;
    const toggle = document.getElementById("theme-toggle");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const stored = localStorage.getItem("theme");
    const system = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    const theme = stored === "light" || stored === "dark" ? stored : system;

    const apply = (t) => {
        root.dataset.theme = t;
        if (toggle) {
            toggle.setAttribute("aria-pressed", String(t === "light"));
        }
        if (metaTheme) {
            metaTheme.content = t === "light" ? "#fafaf9" : "#0a0a0c";
        }
    };

    apply(theme);

    if (toggle) {
        toggle.addEventListener("click", () => {
            const next = root.dataset.theme === "light" ? "dark" : "light";
            localStorage.setItem("theme", next);
            apply(next);
        });
    }

    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
})();
