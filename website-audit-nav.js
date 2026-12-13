(() => {
  const dropdowns = Array.from(document.querySelectorAll(".nav-dropdown"));
  const toggles = Array.from(document.querySelectorAll("[data-nav-toggle]"));

  function closeDropdowns(except) {
    dropdowns.forEach((dropdown) => {
      if (dropdown === except) return;
      dropdown.classList.remove("is-open");
      dropdown.querySelectorAll("[data-nav-toggle]").forEach((toggle) => {
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      if (!window.matchMedia("(max-width: 700px)").matches) return;
      const dropdown = toggle.closest(".nav-dropdown");
      const opening = !dropdown.classList.contains("is-open");
      closeDropdowns(dropdown);
      dropdown.classList.toggle("is-open", opening);
      toggle.setAttribute("aria-expanded", String(opening));
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".top-nav")) closeDropdowns();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeDropdowns();
  });
})();
