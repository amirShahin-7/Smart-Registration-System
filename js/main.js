var loginEmailInput = document.getElementById("loginEmail");
var loginPasswordInput = document.getElementById("loginPassword");
var loginBtn = document.getElementById("loginBtn");
var signupNameInput = document.getElementById("signUpUsername");
var signupEmailInput = document.getElementById("signUpEmail");
var signUpPassInput = document.getElementById("signUpPassword");
var signUpBtn = document.getElementById("signupBtn");
var allMsg = document.getElementById("allMsg");
var invalidMsgLogin = document.getElementById("invalidMsgLogin");
var userNameElement = document.getElementById("userName");
var logoutElement = document.getElementById("logout");

var users = JSON.parse(localStorage.getItem("users")) || [];

var msgs = {
  nameMsg:
    "Username must be at least 3 characters and contain only letters and numbers.",
  emailMsg: "Please enter a valid email address.",
  passwordMsg: "Password must be at least 6 digits and contain only numbers.",
  existMsg: "This email is already registered. Please login.",
  successMsg: "Success! You can login now.",
  requiredMsg: "All inputs are required.",
  notFoundMsg: "This email is not registered.",
  wrongPassMsg: "Incorrect password.",
};

var regex = {
  signUpUsername: /^[a-zA-Z0-9]{3,}$/,
  signUpEmail: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  signUpPassword: /^[0-9]{6,}$/,
};

function validateInput(input, msgElementId, msgText) {
  var value = input.value;
  var msgElement = document.getElementById(msgElementId);

  if (value === "") {
    showMsg(allMsg, msgs.requiredMsg, "danger");
    return false;
  }

  if (regex[input.id].test(value)) {
    msgElement.classList.replace("d-block", "d-none");
    return true;
  } else {
    msgElement.textContent = msgText;
    msgElement.classList.replace("d-none", "d-block");
    return false;
  }
}

function showMsg(element, text, type) {
  element.textContent = text;
  element.classList.add(`text-${type}`, "d-block");
  element.classList.remove(
    "d-none",
    type === "success" ? "text-danger" : "text-success"
  );
}

function clearInputs(...inputs) {
  inputs.forEach((input) => (input.value = ""));
}

function addUser() {
  if (
    !signupNameInput.value ||
    !signupEmailInput.value ||
    !signUpPassInput.value
  ) {
    return showMsg(allMsg, msgs.requiredMsg, "danger");
  }

  var validName = validateInput(signupNameInput, "nameMsg", msgs.nameMsg);
  var validEmail = validateInput(signupEmailInput, "emailMsg", msgs.emailMsg);
  var validPass = validateInput(
    signUpPassInput,
    "passwordMsg",
    msgs.passwordMsg
  );

  if (!(validName && validEmail && validPass)) return;

  var newUser = {
    name: signupNameInput.value,
    email: signupEmailInput.value,
    password: signUpPassInput.value,
  };

  var exists = users.some((u) => u.email === newUser.email);

  if (exists) {
    showMsg(allMsg, msgs.existMsg, "danger");
    return;
  }

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  clearInputs(signupNameInput, signupEmailInput, signUpPassInput);
  showMsg(allMsg, msgs.successMsg, "success");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
}

function loginUser() {
  var email = loginEmailInput.value;
  var password = loginPasswordInput.value;

  if (!email || !password) {
    return showMsg(invalidMsgLogin, msgs.requiredMsg, "danger");
  }

  var foundUser = users.find((u) => u.email === email);

  if (!foundUser) {
    return showMsg(invalidMsgLogin, msgs.notFoundMsg, "danger");
  }

  if (foundUser.password !== password) {
    return showMsg(invalidMsgLogin, msgs.wrongPassMsg, "danger");
  }

  //  Save currentUser in local Storage
  localStorage.setItem("currentUser", JSON.stringify(foundUser));
  clearInputs(loginEmailInput, loginPasswordInput);
  showMsg(invalidMsgLogin, "Login successful!", "success");

  setTimeout(() => {
    window.location.href = "home.html";
  }, 700);
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

//  check if user already login before..
if (window.location.pathname.includes("home.html")) {
  var currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    window.location.href = "index.html";
  } else if (userNameElement) {
    userNameElement.textContent = currentUser.name;
  }
}

//  Events
signUpBtn && signUpBtn.addEventListener("click", addUser);
loginBtn && loginBtn.addEventListener("click", loginUser);
logoutElement && logoutElement.addEventListener("click", logout);
