function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const cpass = document.getElementById("confirmPassword").value;

  if (user === "" || pass === "" || cpass === "") {
    document.getElementById("msg").innerText =
      "All fields are required!";
    return;
  }

  if (pass !== cpass) {
    document.getElementById("msg").innerText =
      "Password and Confirm Password must match!";
    return;
  }

  const now = new Date().toLocaleString();

  
  sessionStorage.setItem("username", user);
  sessionStorage.setItem("logindate", now);

  showDashboard();
}

function checkSession() {
  if (sessionStorage.getItem("username")) {
    showDashboard();
  }
}

function showDashboard() {
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");

  document.getElementById("user").innerText =
    sessionStorage.getItem("username");

  document.getElementById("date").innerText =
    sessionStorage.getItem("logindate");
}

function logout() {
  sessionStorage.clear();
  location.reload();
}
