/* ── Hamburger ── */
const btn = document.getElementById("hamburgerBtn");
const menu = document.getElementById("mobileMenu");

btn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  btn.classList.toggle("open", isOpen);
  btn.setAttribute("aria-expanded", isOpen);
  menu.setAttribute("aria-hidden", !isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
});

// Close on nav link click
document.querySelectorAll(".mob-link").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", false);
    menu.setAttribute("aria-hidden", true);
    document.body.style.overflow = "";
  });
});

// Close on outside click
document.addEventListener("click", (e) => {
  if (
    !menu.contains(e.target) &&
    !btn.contains(e.target) &&
    menu.classList.contains("open")
  ) {
    menu.classList.remove("open");
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", false);
    menu.setAttribute("aria-hidden", true);
    document.body.style.overflow = "";
  }
});

/* ── Scroll Reveal ── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ── Nav shadow on scroll ── */
window.addEventListener("scroll", () => {
  document.getElementById("mainNav").style.boxShadow =
    window.scrollY > 10 ? "0 2px 20px rgba(0,98,105,0.1)" : "none";
});
