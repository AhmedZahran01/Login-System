const users = JSON.parse(localStorage.getItem("users")) || [];
const msg = document.getElementById("msg");

document.getElementById("loginBtn").addEventListener("click", function () {
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPass").value.trim();

  if (!email || !pass) {
    msg.textContent = "⚠️ Please fill all fields!";
    msg.style.color = "red";
    return;
  }

  const user = users.find(u => u.email === email && u.pass === pass);
  if (!user) {
    msg.textContent = "❌ Invalid email or password!";
    msg.style.color = "red";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));

  msg.textContent = "✅ Login successful! Redirecting...";
  msg.style.color = "green";

  setTimeout(() => {
    window.location.href = "home.html";
  }, 1500);
});
