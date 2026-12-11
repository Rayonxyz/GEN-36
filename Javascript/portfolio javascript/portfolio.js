// Shared interactions for the portfolio pages.
const body = document.body;
const menuButton = document.querySelector("#menu-toggle");
const siteMenu = document.querySelector("#site-menu");
const themeButton = document.querySelector("#theme-toggle");
const backToTop = document.querySelector("#back-to-top");

function setMenuOpen(isOpen) {
  if (!menuButton || !siteMenu) return;

  menuButton.setAttribute("aria-expanded", String(isOpen));
  siteMenu.classList.toggle("hidden", !isOpen);

  if (isOpen) {
    siteMenu.classList.remove("hidden");
  }
}

function initializeMenu() {
  if (!menuButton || !siteMenu) return;

  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  siteMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 640) {
      siteMenu.classList.remove("hidden");
    } else if (menuButton.getAttribute("aria-expanded") !== "true") {
      siteMenu.classList.add("hidden");
    }
  });
}

function initializeTheme() {
  if (!themeButton) return;

  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    body.classList.add("dark");
  }

  themeButton.setAttribute("aria-pressed", String(body.classList.contains("dark")));

  themeButton.addEventListener("click", () => {
    const isDark = body.classList.toggle("dark");
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.textContent = isDark ? "☀ Light" : "☾ Dark";
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  });

  if (body.classList.contains("dark")) {
    themeButton.textContent = "☀ Light";
  }
}

function initializeProjectFilters() {
  const controls = document.querySelector("#project-filters");
  const cards = document.querySelectorAll("[data-category]");

  if (!controls || !cards.length) return;

  controls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    const filter = button.dataset.filter;

    controls.querySelectorAll("[data-filter]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("bg-teal-800", active);
      item.classList.toggle("text-white", active);
      item.classList.toggle("bg-white", !active);
      item.classList.toggle("text-teal-900", !active);
      item.setAttribute("aria-pressed", String(active));
    });

    cards.forEach((card) => {
      card.classList.toggle(
        "hidden",
        filter !== "all" && card.dataset.category !== filter
      );
    });
  });
}

function initializeContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const fields = [...form.querySelectorAll("[data-required]")];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(field) {
    const message = form.querySelector(`#${field.id}-error`);
    let errorMessage = "";

    if (!field.value.trim()) {
      errorMessage = `${field.labels[0].textContent} is required.`;
    } else if (field.type === "email" && !emailPattern.test(field.value.trim())) {
      errorMessage = "Enter a valid email address.";
    }

    message.textContent = errorMessage;
    field.setAttribute("aria-invalid", String(Boolean(errorMessage)));
    return !errorMessage;
  }

  fields.forEach((field) => {
    field.addEventListener("input", () => validateField(field));
    field.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const valid = fields.map(validateField).every(Boolean);
    const status = form.querySelector("#form-status");

    if (!valid) {
      status.textContent = "Please fix the fields marked above.";
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    status.textContent =
      "Thanks! Your message is ready. This demo form does not send messages yet.";
  });
}

function initializeBackToTop() {
  if (!backToTop) return;

  const updateVisibility = () => {
    backToTop.classList.toggle("hidden", window.scrollY < 300);
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  updateVisibility();
}

initializeMenu();
initializeTheme();
initializeProjectFilters();
initializeContactForm();
initializeBackToTop();