/* ==========================================================================
   Portfolio Interactive Behaviors & Accessibility Helpers
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initDetailsPanels();
  initContactForm();
  initNavActiveState();
});

/**
 * Toggles any [data-target] button's matching panel and updates ARIA state.
 * Expected markup example:
 *   <button type="button" data-target="project-1-details" aria-expanded="false">Details</button>
 *   <div id="project-1-details" class="details-panel" hidden>...</div>
 */
function initDetailsPanels() {
  const toggles = document.querySelectorAll("[data-target]");

  toggles.forEach((button) => {
    const targetId = button.getAttribute("data-target");
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;

    const isInitiallyOpen = !panel.hasAttribute("hidden");
    button.setAttribute("aria-expanded", String(isInitiallyOpen));

    button.addEventListener("click", () => {
      const willExpand = panel.hasAttribute("hidden");
      if (willExpand) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
      button.setAttribute("aria-expanded", String(willExpand));
    });
  });
}

/**
 * Validates required fields on #contact-form (if present) and displays
 * accessible field errors (.error-msg) plus a .status-banner message.
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusBanner =
    form.querySelector(".status-banner") || createStatusBanner(form);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = Array.from(
      form.querySelectorAll("input[required], textarea[required]")
    );
    let firstInvalidField = null;
    let isValid = true;

    fields.forEach((field) => {
      const errorEl = findErrorElement(field);
      const value = field.value.trim();
      let message = "";

      if (!value) {
        message = "This field is required.";
      } else if (field.type === "email" && !isValidEmail(value)) {
        message = "Please enter a valid email address.";
      }

      if (message) {
        isValid = false;
        field.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = message;
        if (!firstInvalidField) firstInvalidField = field;
      } else {
        field.removeAttribute("aria-invalid");
        if (errorEl) errorEl.textContent = "";
      }
    });

    if (!isValid) {
      statusBanner.className = "status-banner";
      statusBanner.setAttribute("role", "alert");
      statusBanner.textContent = "Please fix the highlighted fields above.";
      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    statusBanner.className = "status-banner success";
    statusBanner.setAttribute("role", "status");
    statusBanner.textContent =
      "Thanks for reaching out! Your message has been validated.";
    form.reset();
  });

  // Clear invalid state as the user edits a field
  form.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) {
      return;
    }
    if (target.getAttribute("aria-invalid") === "true") {
      target.removeAttribute("aria-invalid");
      const errorEl = findErrorElement(target);
      if (errorEl) errorEl.textContent = "";
    }
  });
}

/**
 * Marks the current navigation link inside nav[aria-label="Main navigation"]
 * with aria-current="page" when its href matches the active document.
 */
function initNavActiveState() {
  const navLinks = document.querySelectorAll('nav[aria-label="Main navigation"] a[href]');
  if (!navLinks.length) return;

  const currentFile =
    window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;

    const targetFile = href.split("/").pop();
    if (targetFile === currentFile) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function findErrorElement(field) {
  const describedBy = field.getAttribute("aria-describedby");
  if (describedBy) {
    const ids = describedBy.split(/\s+/);
    for (const id of ids) {
      const candidate = document.getElementById(id);
      if (candidate && candidate.classList.contains("error-msg")) {
        return candidate;
      }
    }
  }
  const next = field.nextElementSibling;
  return next && next.classList.contains("error-msg") ? next : null;
}

function createStatusBanner(form) {
  const banner = document.createElement("div");
  banner.className = "status-banner";
  banner.setAttribute("aria-live", "polite");
  form.appendChild(banner);
  return banner;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
