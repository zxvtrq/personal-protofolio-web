(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.querySelector("#projectSearch");
  const projectCards = document.querySelectorAll(".project-card");
  const emptyState = document.querySelector("#emptyProjects");
  const year = document.querySelector("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.addEventListener("click", (event) => {
      if (event.target.matches("a")) {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  let activeFilter = "all";

  function updateProjects() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const title = card.dataset.title.toLowerCase();
      const matchesFilter = activeFilter === "all" || category.includes(activeFilter);
      const matchesSearch = title.includes(query);
      const visible = matchesFilter && matchesSearch;

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0;
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      updateProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", updateProjects);
  }

  updateProjects();
})();
