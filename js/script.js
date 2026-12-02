const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const navigationLinks = navigation.querySelectorAll("a");

function setMenuOpen(isOpen) {
  const isDesktop = window.matchMedia("(min-width: 769px)").matches;
  const shouldOpen = isOpen && !isDesktop;

  menuButton.setAttribute("aria-expanded", String(shouldOpen));
  menuButton.setAttribute("aria-label", shouldOpen ? "Fechar menu" : "Abrir menu");
  navigation.classList.toggle("is-open", shouldOpen);
  document.body.classList.toggle("menu-open", shouldOpen);

  if (isDesktop) {
    navigation.style.removeProperty("visibility");
    navigation.style.removeProperty("opacity");
    navigation.style.removeProperty("transform");
  } else {
    navigation.style.visibility = shouldOpen ? "visible" : "hidden";
    navigation.style.opacity = shouldOpen ? "1" : "0";
    navigation.style.transform = shouldOpen ? "translateY(0)" : "translateY(-8px)";
  }
}

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isExpanded);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 769px)").matches) setMenuOpen(false);
});

window.matchMedia("(min-width: 769px)").addEventListener("change", (event) => {
  if (event.matches) setMenuOpen(false);
});

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());