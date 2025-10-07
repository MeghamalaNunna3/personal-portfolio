// Smooth scrolling for navbar links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Resume button action
document.querySelector(".btn1").addEventListener("click", () => {
  window.open("MEGHAMALA_RESUME.pdf", "_blank");
});

// Contact form submission
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you! Your message has been sent successfully.");
  e.target.reset();
});
