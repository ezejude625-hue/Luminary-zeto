/* Hamburger */
const hBtn = document.getElementById("hamburgerBtn");
const mMenu = document.getElementById("mobileMenu");
hBtn.addEventListener("click", () => {
  const open = mMenu.classList.toggle("open");
  hBtn.classList.toggle("open", open);
  hBtn.setAttribute("aria-expanded", open);
  mMenu.setAttribute("aria-hidden", !open);
  document.body.style.overflow = open ? "hidden" : "";
});
document.querySelectorAll(".mob-link").forEach((l) =>
  l.addEventListener("click", () => {
    mMenu.classList.remove("open");
    hBtn.classList.remove("open");
    document.body.style.overflow = "";
  }),
);

/* Password toggle */
function togglePass(inputId, iconId) {
  const inp = document.getElementById(inputId);
  const ico = document.getElementById(iconId);
  const isPass = inp.type === "password";
  inp.type = isPass ? "text" : "password";
  ico.textContent = isPass ? "visibility_off" : "visibility";
}

/* Plan select */
function selectPlan(el) {
  document
    .querySelectorAll(".plan-opt")
    .forEach((o) => o.classList.remove("sel"));
  el.classList.add("sel");
}

/* Password strength */
function checkStrength(val) {
  const segs = ["s1", "s2", "s3", "s4"].map((id) =>
    document.getElementById(id),
  );
  const label = document.getElementById("slabel");
  segs.forEach((s) => (s.className = "seg"));
  if (!val) {
    label.innerHTML = "";
    return;
  }
  let sc = 0;
  if (val.length >= 8) sc++;
  if (/[A-Z]/.test(val)) sc++;
  if (/[0-9]/.test(val)) sc++;
  if (/[^A-Za-z0-9]/.test(val)) sc++;
  const cls = ["weak", "fair", "good", "strong"];
  const lbls = [
    "",
    "Weak — add numbers & symbols",
    "Fair — add uppercase or symbols",
    "Good password",
    "Strong password",
  ];
  const icons = [
    "",
    "error_outline",
    "warning_amber",
    "check_circle_outline",
    "check_circle",
  ];
  const colors = ["", "#e05c5c", "#f59e0b", "var(--teal)", "var(--teal-dark)"];
  for (let i = 0; i < sc; i++) segs[i].classList.add(cls[sc - 1] || "weak");
  label.style.color = colors[sc] || "";
  label.innerHTML = val.length
    ? `<span class="material-icons" style="font-size:.85rem;color:${colors[sc]}">${icons[sc]}</span> ${lbls[sc]}`
    : "";
}

/* Signup submit */
function handleSignup(e) {
  e.preventDefault();
  const btn = document.getElementById("signupBtn");
  const txt = document.getElementById("signupBtnText");
  const ico = document.getElementById("submitIcon");
  btn.disabled = true;
  txt.textContent = "Creating your account…";
  ico.textContent = "hourglass_top";
  setTimeout(() => {
    document.getElementById("signupForm").style.display = "none";
    document.querySelector(".social-row").style.display = "none";
    document.querySelector(".divider").style.display = "none";
    document.querySelector(".form-sub").style.display = "none";
    document.querySelector(".switch-link").style.display = "none";
    document.getElementById("successState").style.display = "block";
    document.querySelector(".form-title").innerHTML =
      "Welcome to<br/><em>Luminary!</em>";
  }, 1600);
}
