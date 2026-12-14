
(() => {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const icon = button?.querySelector(".theme-icon");

  const media = window.matchMedia(
    "(prefers-color-scheme: dark)"
  );

  function getTheme() {
    return root.dataset.theme ||
      (media.matches ? "dark" : "light");
  }

  function updateButton(theme) {
    if (!button || !icon) return;

    const dark = theme === "dark";

    icon.textContent = dark ? "☀" : "☾";

    button.setAttribute(
      "aria-label",
      dark ? "Switch to light mode" : "Switch to dark mode"
    );

    button.title = dark
      ? "Switch to light mode"
      : "Switch to dark mode";
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    updateButton(theme);
  }

  updateButton(getTheme());

  button?.addEventListener("click", () => {
    const next = getTheme() === "dark"
      ? "light"
      : "dark";

    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      // Theme still works for the current page.
    }

    applyTheme(next);
  });

  media.addEventListener("change", (event) => {
    let saved = null;

    try {
      saved = localStorage.getItem("theme");
    } catch (e) {}

    if (!saved) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });
})();
