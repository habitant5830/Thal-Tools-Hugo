const themeToggle = document.getElementById("themeToggle");
const themeToggleIcon = document.getElementById("themeToggleIcon");

if (themeToggle && themeToggleIcon) {
  function updateThemeButton() {
    const isDark = document.documentElement.dataset.theme === "dark";

    themeToggleIcon.textContent = isDark ? "☀" : "☾";

    const label = isDark ? "Switch to light theme" : "Switch to dark theme";

    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
  }

  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    const nextTheme = isDark ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("thal-theme", nextTheme);

    updateThemeButton();
  });
}
