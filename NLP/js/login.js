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

document.getElementById("successAlert").style.display = "none";

function handleLogin(e) {
  e.preventDefault();
  const btn = document.getElementById("loginBtn");
  const txt = document.getElementById("loginBtnText");
  btn.disabled = true;
  txt.textContent = "Signing in…";
  btn.querySelector(".material-icons").textContent = "hourglass_top";

  setTimeout(() => {
    document.getElementById("loginForm").style.display = "none";
    document.querySelector(".form-sub").style.display = "none";
    document.querySelector(".social-row").style.display = "none";
    document.querySelector(".divider").style.display = "none";
    document.getElementById("successAlert").style.display = "flex";
    document.querySelector(".form-title").innerHTML = "You're <em>in!</em>";

    // Redirect after 28.6s to make total 30s
    setTimeout(() => {
      window.location.href = "/homepage.html";
    }, 4000);
  }, 1400);
}

/* Login submit */ /*
function handleLogin(e) {
  e.preventDefault();
  const btn = document.getElementById("loginBtn");
  const txt = document.getElementById("loginBtnText");
  btn.disabled = true;
  txt.textContent = "Signing in…";
  btn.querySelector(".material-icons").textContent = "hourglass_top";
  setTimeout(() => {
    document.getElementById("loginForm").style.display = "none";
    document.querySelector(".form-sub").style.display = "none";
    document.querySelector(".social-row").style.display = "none";
    document.querySelector(".divider").style.display = "none";
    document.getElementById("successAlert").style.display = "flex";
    document.querySelector(".form-title").innerHTML = "You're <em>in!</em>";

    // Redirect after showing success message for 4.5s
    setTimeout(() => {
      window.location.href = "/homepage.html";
    }, 4000);
  }, 1400);
}*/
