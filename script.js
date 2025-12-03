// Smooth scroll and active nav
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetSelector = btn.getAttribute("data-target");
    const target = document.querySelector(targetSelector);
    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "start" });

    navLinks.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// Reveal sections on scroll
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.15 }
);

sections.forEach((section) => observer.observe(section));
