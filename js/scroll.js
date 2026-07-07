(function () {
  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".scroll-progress");
  const backToTop = document.querySelector(".back-to-top");
  const links = document.querySelectorAll(".nav-link[href^='#']");
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function updateScrollState() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

    if (progress) {
      progress.style.width = `${percent}%`;
    }

    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 24);
    }

    if (backToTop) {
      backToTop.classList.toggle("show", window.scrollY > 500);
    }

    const current = sections
      .slice()
      .reverse()
      .find((section) => window.scrollY >= section.offsetTop - 140);
    if (current) {
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
      });
    }
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("load", updateScrollState);

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
