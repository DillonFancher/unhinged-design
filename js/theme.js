// Gallery-only theme picker: index.html?theme=signal swaps the stylesheet.
// Loaded in the head so the chosen theme applies before first paint.
// Without JavaScript, or without the parameter, the page stays on the default look.
(() => {
  "use strict";

  const defaultTheme = "unhinged";
  const themes = {
    unhinged: { stylesheet: "css/unhinged.css" },
    signal: {
      stylesheet: "css/signal.css",
      swatchNames: { "--plasma": "violet", "--ember": "orange", "--viz-cat-5": "viz periwinkle" },
    },
  };

  const requested = new URLSearchParams(window.location.search).get("theme");
  const name = Object.prototype.hasOwnProperty.call(themes, requested) ? requested : defaultTheme;
  const theme = themes[name];

  const link = document.querySelector("link[data-theme-stylesheet]");
  if (link && name !== defaultTheme) {
    // Replace the default link while the head is still being parsed. A parser-inserted
    // stylesheet blocks rendering, so the page never paints unstyled or in the wrong theme.
    link.remove();
    document.write(`<link rel="stylesheet" href="${theme.stylesheet}" data-theme-stylesheet>`);
  }
  document.documentElement.dataset.theme = name;

  document.addEventListener("DOMContentLoaded", () => {
    // Mark the active entry in the picker.
    document.querySelectorAll("[data-theme-link]").forEach((anchor) => {
      if (anchor.dataset.themeLink === name) anchor.setAttribute("aria-current", "page");
      else anchor.removeAttribute("aria-current");
    });

    // Reveal examples that only one theme styles.
    document.querySelectorAll("[data-theme-only]").forEach((element) => {
      element.hidden = element.dataset.themeOnly !== name;
    });

    if (name === defaultTheme) return;

    // Swatch captions carry the default theme's values in the markup; refresh them from the live tokens.
    const tokens = window.getComputedStyle(document.documentElement);
    document.querySelectorAll("[data-token]").forEach((caption) => {
      const token = caption.dataset.token;
      const value = tokens.getPropertyValue(token).trim();
      if (!value) return;
      const label = (theme.swatchNames && theme.swatchNames[token]) || caption.textContent.split(" / ")[0];
      caption.textContent = `${label} / ${value}`;
    });
  });
})();
