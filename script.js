document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const msg = document.getElementById("form-msg");
    msg.textContent = "Thank you! Your message has been sent.";
    this.reset();
  });
