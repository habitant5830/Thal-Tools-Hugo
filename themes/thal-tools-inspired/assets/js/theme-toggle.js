(() => {
  const toggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  let preference = "system";

  try {
    preference = localStorage.getItem("thal-theme") || "system";
  } catch (error) {}

  function applyTheme() {
    const theme =
      preference === "system" ? (media.matches ? "dark" : "light") : preference;

    root.dataset.theme = theme;
    root.dataset.themePreference = preference;

    if (toggle) {
      toggle.textContent = theme === "dark" ? "☀" : "☾";

      const label =
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
    }
  }

  applyTheme();

  if (toggle) {
    toggle.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";

      try {
        localStorage.setItem("thal-theme", preference);
      } catch (error) {}

      applyTheme();
    });
  }

  media.addEventListener("change", () => {
    if (preference === "system") applyTheme();
  });
})();
