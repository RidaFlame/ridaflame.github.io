// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navLinks.classList.toggle("open");
});

// Close nav when clicking a link on mobile
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName.toLowerCase() === "a" && navLinks.classList.contains("open")) {
    navLinks.classList.remove("open");
    navToggle.classList.remove("active");
  }
});

// Scroll reveal using IntersectionObserver
const revealEls = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealEls.forEach((el) => observer.observe(el));

// Contact form fake submit
const form = document.querySelector(".contact-form");
const statusEl = document.querySelector(".form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.textContent = "Sending...";
  setTimeout(() => {
    statusEl.textContent =
      "Thanks for reaching out. You’ll get a response soon.";
    form.reset();
  }, 900);
});

// Dynamic year in footer
document.getElementById("year").textContent = new Date().getFullYear();
