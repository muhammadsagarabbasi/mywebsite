document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("successMessage").classList.remove("hidden");
  setTimeout(() => {
    document.getElementById("successMessage").classList.add("hidden");
    document.getElementById("contactForm").reset();
  }, 3000);
});
