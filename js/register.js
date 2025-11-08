let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("registerBtn").addEventListener("click", function () {
  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const pass = document.getElementById("userPass").value.trim();
  const msg = document.getElementById("msg");

  if (!name || !email || !pass) {
    msg.textContent = "⚠️ All fields are required!";
    msg.style.color = "red";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    msg.textContent = "❌ Please enter a valid email!";
    msg.style.color = "red";
    return;
  }

  if (users.some(u => u.email === email)) {
    msg.textContent = "⚠️ Email already exists!";
    msg.style.color = "red";
    return;
  }

  users.push({ name, email, pass });
  localStorage.setItem("users", JSON.stringify(users));

  msg.textContent = "✅ Registered successfully! Redirecting...";
  msg.style.color = "green";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
});
