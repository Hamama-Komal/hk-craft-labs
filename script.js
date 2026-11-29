// HK Craft Labs — small progressive enhancements. The page works without this file.

(function () {
  "use strict";

  const SUPPORT_EMAIL = "hkcraftlabs.support@gmail.com";

  const root = document.documentElement;
  root.classList.add("js");

  // Light / dark switch. Follows the system until the visitor picks one, then remembers it.
  const toggle = document.getElementById("theme-toggle");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.dataset.theme || (systemDark.matches ? "dark" : "light");
  const labelToggle = () => {
    if (!toggle) return;
    const next = currentTheme() === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", `Switch to ${next} theme`);
    toggle.title = `Switch to ${next} theme`;
  };
  if (toggle) {
    labelToggle();
    toggle.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("hk-theme", next); } catch (e) {}
      labelToggle();
    });
    systemDark.addEventListener("change", labelToggle);
  }

  // Gentle reveal as sections scroll in.
  const targets = document.querySelectorAll(
    ".section__head, .app, .principles li, .support__intro, .brief, .stat, .band__row, .legal__body section"
  );
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    targets.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  // The support form composes an email and hands it to the visitor's email app.
  const form = document.getElementById("brief");
  if (!form) return;

  const errorBox = document.getElementById("form-error");

  function showError(text, field) {
    errorBox.textContent = text;
    errorBox.hidden = false;
    field.setAttribute("aria-invalid", "true");
    field.focus();
  }

  form.addEventListener("input", (event) => {
    event.target.removeAttribute("aria-invalid");
    errorBox.hidden = true;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const app = data.get("app") || "HK Craft Labs in general";
    const topic = data.get("topic") || "Something else";
    const text = (data.get("message") || "").trim();
    const name = (data.get("name") || "").trim();

    if (text.length < 10) {
      showError("Add a line or two so we know how to help.", form.elements.message);
      return;
    }
    if (!name) {
      showError("Let us know what to call you.", form.elements.name);
      return;
    }

    const subject = `${app}: ${topic}`;
    const body = [`Hi HK Craft Labs,`, ``, text, ``, `App: ${app}`, `Topic: ${topic}`, ``, `— ${name}`].join("\n");
    window.location.href =
      `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
