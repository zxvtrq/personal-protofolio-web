(function () {
  const loader = document.querySelector(".loader");
  const revealItems = document.querySelectorAll(".reveal");
  const skillCards = document.querySelectorAll(".skill-card");
  const counters = document.querySelectorAll("[data-count]");
  const typingTarget = document.querySelector(".typing-text");

  window.addEventListener("load", () => {
    if (loader) {
      loader.classList.add("hide");
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");

        if (entry.target.classList.contains("skill-card")) {
          const bar = entry.target.querySelector(".bar i");
          bar.style.width = `${entry.target.dataset.percent}%`;
        }

        if (entry.target.hasAttribute("data-count")) {
          animateCounter(entry.target);
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  revealItems.forEach((item) => observer.observe(item));
  skillCards.forEach((item) => observer.observe(item));
  counters.forEach((item) => observer.observe(item));

  function animateCounter(element) {
    const target = Number(element.dataset.count);
    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      element.textContent = Math.floor(progress * target);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  if (typingTarget) {
    const words = typingTarget.dataset.words.split(",");
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {
      const word = words[wordIndex];
      typingTarget.textContent = word.slice(0, charIndex);

      if (!deleting && charIndex < word.length) {
        charIndex += 1;
      } else if (deleting && charIndex > 0) {
        charIndex -= 1;
      } else if (!deleting) {
        deleting = true;
        setTimeout(type, 1200);
        return;
      } else {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }

      setTimeout(type, deleting ? 45 : 85);
    }

    type();
  }

  document.querySelectorAll(".ripple").forEach((button) => {
    button.addEventListener("click", (event) => {
      const rect = button.getBoundingClientRect();
      const dot = document.createElement("span");
      const size = Math.max(rect.width, rect.height);

      dot.className = "ripple-dot";
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${event.clientX - rect.left - size / 2}px`;
      dot.style.top = `${event.clientY - rect.top - size / 2}px`;
      button.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove());
    });
  });
})();
