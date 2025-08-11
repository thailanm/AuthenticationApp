function register() {
  let username = document.getElementById("regUsername").value;
  let password = document.getElementById("regPassword").value;

  if (!username || !password) {
    document.getElementById("regMessage").innerText = "Please fill in all fields.";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let userExists = users.find(u => u.username === username);

  if (userExists) {
    document.getElementById("regMessage").innerText = "Username already exists.";
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  document.getElementById("regMessage").innerText = "Registration successful!";
}

function login() {
  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let validUser = users.find(u => u.username === username && u.password === password);

  if (validUser) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("loginMessage").innerText = "Invalid username or password.";
  }
}
