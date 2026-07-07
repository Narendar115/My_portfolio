// ===== Mobile menu =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// ===== Scroll progress / signal rail + navbar shadow =====
const signalFill = document.getElementById("signalFill");
const navbar = document.getElementById("navbar");

function updateSignal() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  signalFill.style.width = pct + "%";
  navbar.classList.toggle("scrolled", scrollTop > 12);
}
window.addEventListener("scroll", updateSignal);
updateSignal();

// ===== Reveal on scroll =====
const revealTargets = document.querySelectorAll(
  ".module-card, .project-card, .stack-block, .skill-col, .about-facts li, .profile-chip, .timeline-item, .why-item, .stat"
);

revealTargets.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(16px)";
  el.style.transition = "opacity .5s ease, transform .5s ease";
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach(el => observer.observe(el));

// ===== Respect reduced motion =====
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (prefersReducedMotion) {
  revealTargets.forEach(el => {
    el.style.transition = "none";
    el.style.opacity = 1;
    el.style.transform = "none";
  });
}