document.addEventListener("DOMContentLoaded", () => {
  const loggedIn = localStorage.getItem("loggedIn");
  const user = JSON.parse(localStorage.getItem("user"));

  const loginLink = document.getElementById("loginLink");
  const signupLink = document.getElementById("signupLink");
  const profileBox = document.getElementById("profileBox");
  const avatar = document.getElementById("avatar");
  const navUsername = document.getElementById("navUsername");

  if (loggedIn === "true" && user) {
    loginLink.style.display = "none";
    signupLink.style.display = "none";
    profileBox.style.display = "flex";

    avatar.textContent = user.user_name.charAt(0).toUpperCase();
    navUsername.textContent = user.user_name;
  }
});

function logout() {
  localStorage.removeItem("loggedIn");
  location.href = "index.html";
}
