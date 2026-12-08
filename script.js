/* =====================================
   1. LEARNING JOURNEY BUTTON TOGGLE
====================================== */
const messageButton = document.getElementById("message-button");
const learningMessage = document.getElementById("learning-message");

const goalMessages = [
  "My goal is to build accessible, responsive web applications while growing my foundation in IT and systems.",
  "I am practicing clean HTML, modern CSS layouts, and interactive JavaScript for my capstone portfolio.",
  "Click again anytime to cycle through my learning goals!"
];

let messageIndex = 0;

if (messageButton && learningMessage) {
  messageButton.addEventListener("click", () => {
    learningMessage.textContent = goalMessages[messageIndex];
    messageIndex = (messageIndex + 1) % goalMessages.length;
  });
}

/* =====================================
   2. LIVE COLOR PREVIEW
====================================== */
const colorInput = document.getElementById("color-input");
const colorPreview = document.getElementById("color-preview");
const colorHelp = document.getElementById("color-help");

const DEFAULT_PREVIEW_BG = "#17324d";
const DEFAULT_HELP_TEXT = "The preview changes color as you type a valid CSS color.";

function isValidCssColor(value) {
  if (!value) return false;
  return typeof CSS !== "undefined" && typeof CSS.supports === "function"
    ? CSS.supports("color", value)
    : false;
}

function getContrastingTextColor(bgColor) {
  const probe = document.createElement("span");
  probe.style.color = bgColor;
  probe.style.display = "none";
  document.body.appendChild(probe);

  const computed = getComputedStyle(probe).color;
  probe.remove();

  const match = computed.match(/\d+(\.\d+)?/g);
  if (!match || match.length < 3) return "#ffffff";

  const [r, g, b] = match.map(Number);
  // Relative luminance check to keep preview text readable on light or dark colors
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? "#0f172a" : "#ffffff";
}

if (colorInput && colorPreview) {
  colorInput.addEventListener("input", () => {
    const rawValue = colorInput.value.trim();

    if (!rawValue) {
      colorPreview.style.backgroundColor = DEFAULT_PREVIEW_BG;
      colorPreview.style.color = "#ffffff";
      if (colorHelp) colorHelp.textContent = DEFAULT_HELP_TEXT;
      return;
    }

    if (isValidCssColor(rawValue)) {
      colorPreview.style.backgroundColor = rawValue;
      colorPreview.style.color = getContrastingTextColor(rawValue);
      if (colorHelp) {
        colorHelp.textContent = `Preview updated to "${rawValue}".`;
      }
    } else if (colorHelp) {
      colorHelp.textContent = `"${rawValue}" isn't a recognized CSS color yet—try a name like teal or a hex code like #0f766e.`;
    }
  });
}

/* =====================================
   3. ACTIVE NAVIGATION LINK HIGHLIGHT
====================================== */
const navLinks = document.querySelectorAll("nav a");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  const isHomeMatch =
    (href === "" || href === "index.html") &&
    (currentPage === "" || currentPage === "index.html");

  if (href === currentPage || isHomeMatch) {
    link.setAttribute("aria-current", "page");
  } else {
    link.removeAttribute("aria-current");
  }
});
