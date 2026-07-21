(function () {
    const toggle = document.getElementById("theme-toggle");

    if (!toggle) {
        return;
    }

    const icon = toggle.querySelector(".theme-toggle-icon");
    const label = toggle.querySelector(".theme-toggle-label");

    function renderTheme(theme) {
        const isLight = theme === "light";
        document.documentElement.dataset.theme = theme;
        toggle.setAttribute("aria-pressed", String(isLight));
        toggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
        icon.textContent = isLight ? "◐" : "☀";
        label.textContent = isLight ? "Dark theme" : "Light theme";
        window.dispatchEvent(new CustomEvent("atds:themechange", { detail: { theme: theme } }));
    }

    toggle.addEventListener("click", function () {
        const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        renderTheme(nextTheme);

        try {
            localStorage.setItem("atds-theme", nextTheme);
        } catch (error) {
            // The selected theme still applies when storage is unavailable.
        }
    });

    renderTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
})();
