// Demo credentials
const DEMO_USERNAME = "user123";
const DEMO_PASSWORD = "pass123";

// Handle form submission
document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  // Simple front-end validation
  if (!username || !password) {
    message.textContent = "Please enter username and password.";
    return;
  }

  // Authenticate (demo only)
  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    message.style.color = "green";
    message.textContent = "Login successful! Redirecting...";
    // Simulate redirect
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1200);
  } else {
    message.style.color = "#d8000c";
    message.textContent = "Invalid username or password.";
  }
});