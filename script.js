const authModal = document.querySelector(".auth-modal");
const loginLink = document.querySelector(".login-link");
const registerLink = document.querySelector(".register-link");
const loginBtnmodal = document.querySelector(".login-btn-modal");
const closeBtnmodal = document.querySelector(".close-btn-modal");
const profilebox = document.querySelector(".profile-box");
const avatarcircle = document.querySelector(".avatar-circle");
const alertbox = document.querySelector(".alert-box");

if (registerLink) {
  registerLink.addEventListener("click", (e) => {
    e.preventDefault();
    authModal.classList.add("slide");
  });
}

if (loginLink) {
  loginLink.addEventListener("click", (e) => {
    e.preventDefault();
    authModal.classList.remove("slide");
  });
}

if (loginBtnmodal) {
  loginBtnmodal.addEventListener("click", () => {
    authModal.classList.add("show");
  });
}

if (closeBtnmodal) {
  closeBtnmodal.addEventListener("click", () => {
    authModal.classList.remove("show", "slide");
  });
}

if (avatarcircle && profilebox) {
  avatarcircle.addEventListener("click", (e) => {
    e.stopPropagation();
    profilebox.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!profilebox.contains(e.target)) {
      profilebox.classList.remove("show");
    }
  });
}

if (alertbox) {
  setTimeout(() => {
    alertbox.classList.add("alert-box-show");
  }, 50);

  setTimeout(() => {
    alertbox.classList.remove("alert-box-show");

    setTimeout(() => {
      alertbox.remove();
    }, 1000);
  }, 6000);
}
