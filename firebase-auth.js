const auth = firebase.auth();

// Tabs
document.getElementById("login-tab").onclick = () => {
  document.getElementById("login-tab").classList.add("active");
  document.getElementById("signup-tab").classList.remove("active");
  document.getElementById("login-form").classList.add("active");
  document.getElementById("signup-form").classList.remove("active");
};

document.getElementById("signup-tab").onclick = () => {
  document.getElementById("signup-tab").classList.add("active");
  document.getElementById("login-tab").classList.remove("active");
  document.getElementById("signup-form").classList.add("active");
  document.getElementById("login-form").classList.remove("active");
};

// Login
document.getElementById("login-btn").onclick = () => {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "tracker.html";
    })
    .catch(err => {
      document.getElementById("login-error").textContent = err.message;
    });
};

// Signup
document.getElementById("signup-btn").onclick = () => {
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  const confirm = document.getElementById("confirm-password").value;

  if (password !== confirm) {
    document.getElementById("signup-error").textContent = "Passwords do not match";
    return;
  }

  auth.createUserWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "tracker.html";
    })
    .catch(err => {
      document.getElementById("signup-error").textContent = err.message;
    });
};