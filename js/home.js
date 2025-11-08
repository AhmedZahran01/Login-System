const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const welcomeMsg = document.getElementById("welcomeMsg");

if (!currentUser) {
  window.location.href = "index.html";
} else {
  welcomeMsg.textContent = `Welcome, ${currentUser.name}! 👋`;
}

document.getElementById("logoutBtn").addEventListener("click", function () {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
});
