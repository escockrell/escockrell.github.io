const PORTFOLIO_SCREENS = new Set(["home", "menu", "contact", "contact-sent"]);
const SCREEN_IDS = [
  "home",
  "menu",
  "contact",
  "contact-sent",
  "solver-empty",
  "solver-filled",
  "solver-solving",
  "solver-solved",
  "solver-error",
  "solver-results",
  "solver-changes",
  "solver-techniques",
];

const chrome = document.getElementById("portfolio-chrome");
const footer = document.getElementById("portfolio-footer");
const overlay = document.getElementById("solving-overlay");
const jump = document.getElementById("screen-jump");
const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");
let solveTimer = 0;
let currentScreen = "home";

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open ? "true" : "false");
  menuButton.textContent = open ? "✕" : "☰";
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

function showScreen(name, options = {}) {
  const screen = SCREEN_IDS.includes(name) ? name : "home";
  const view = screen === "menu" ? "home" : screen;
  document.querySelectorAll("[data-screen]").forEach((node) => {
    node.classList.toggle("is-active", node.dataset.screen === view);
  });
  const portfolio = PORTFOLIO_SCREENS.has(screen);
  chrome.hidden = !portfolio;
  footer.hidden = !portfolio;
  overlay.hidden = screen !== "solver-solving";
  setMenu(screen === "menu");
  currentScreen = screen;
  if (jump && jump.value !== screen) jump.value = screen;
  document.title = `Ethan Cockrell portfolio — ${screen}`;
  if (!options.keepScroll) window.scrollTo(0, 0);
  if (options.hash !== false) {
    const next = `#${screen}`;
    if (location.hash !== next) history.replaceState(null, "", next);
  }
  clearTimeout(solveTimer);
  if (screen === "solver-solving" && !options.holdSolving) {
    solveTimer = window.setTimeout(() => showScreen("solver-solved"), 1400);
  }
  if (screen === "home" && options.scrollTo) {
    const target = document.getElementById(options.scrollTo);
    if (target) target.scrollIntoView({ block: "start" });
  }
}

function screenFromHash() {
  const name = (location.hash || "#home").slice(1);
  return SCREEN_IDS.includes(name) ? name : "home";
}

document.addEventListener("click", (event) => {
  const go = event.target.closest("[data-go]");
  if (go) {
    event.preventDefault();
    const dest = go.dataset.go;
    const scrollTo = go.dataset.scroll;
    showScreen(dest, scrollTo ? { scrollTo, keepScroll: true } : {});
    return;
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  const kind = action.dataset.action;
  if (kind === "solve-empty" || kind === "solve-error") showScreen("solver-error");
  if (kind === "solve-filled") showScreen("solver-solving");
  if (kind === "reset-board") showScreen("solver-empty");
  if (kind === "load-filled") showScreen("solver-filled");
  if (kind === "send-contact") showScreen("contact-sent");
});

menuButton.addEventListener("click", () => {
  const open = !nav.classList.contains("open");
  setMenu(open);
  if (currentScreen === "home" || currentScreen === "menu") {
    currentScreen = open ? "menu" : "home";
    if (jump) jump.value = currentScreen;
    history.replaceState(null, "", `#${currentScreen}`);
  }
});

if (jump) {
  jump.addEventListener("change", () => showScreen(jump.value, { holdSolving: true }));
}

window.addEventListener("hashchange", () => showScreen(screenFromHash(), { hash: false, holdSolving: true }));

showScreen(screenFromHash(), { hash: false, holdSolving: true });
