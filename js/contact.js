(function () {
  const form = document.querySelector("#contactForm");
  if (!form) return;

  const message = form.querySelector(".form-message");

  function setFieldState(field) {
    const valid = field.checkValidity();
    field.classList.toggle("error", !valid);
    return valid;
  }

  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => setFieldState(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = Array.from(form.querySelectorAll("input, textarea"));
    const valid = fields.every(setFieldState);

    if (!valid) {
      message.textContent = "Please complete every field with valid information.";
      return;
    }

    message.textContent = "Message validated. Connect EmailJS or a backend to send it.";
    form.reset();
  });
})();
