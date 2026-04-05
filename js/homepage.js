const ham = document.getElementById("ham"),
  mob = document.getElementById("mobMenu");
ham.addEventListener("click", () => {
  const o = mob.classList.toggle("open");
  ham.classList.toggle("open", o);
  document.body.style.overflow = o ? "hidden" : "";
});
document.querySelectorAll(".mob-link").forEach((l) =>
  l.addEventListener("click", () => {
    mob.classList.remove("open");
    ham.classList.remove("open");
    document.body.style.overflow = "";
  }),
);
document.addEventListener("click", (e) => {
  if (
    !mob.contains(e.target) &&
    !ham.contains(e.target) &&
    mob.classList.contains("open")
  ) {
    mob.classList.remove("open");
    ham.classList.remove("open");
    document.body.style.overflow = "";
  }
});
window.addEventListener("scroll", () =>
  document
    .getElementById("mainNav")
    .classList.toggle("scrolled", window.scrollY > 10),
);
const obs = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    }),
  { threshold: 0.08 },
);
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
